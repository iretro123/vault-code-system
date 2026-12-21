import {
  FIRST_MONTH_PROMO,
  stripeObjectId,
  subscriptionEnd,
  validFirstMonthPromoCheckout,
  validFirstMonthPromoSubscriptionLine,
  validReturnCheckout,
  type ReturnConfig,
} from './returnOffer.ts';

/**
 * `afterCommit` runs only after record_vault_return_payment committed the
 * membership + outbox row. Its failures are swallowed: the payment stays
 * acknowledged and the outbox row stays pending for the worker.
 */
export async function fulfillReturnCheckout(session: any, stripe: any, db: any, config: ReturnConfig, afterCommit?: (subscriptionId: string) => Promise<unknown>): Promise<boolean> {
  const link = stripeObjectId(session.payment_link);
  const promo = link === FIRST_MONTH_PROMO.paymentLinkId;
  if (!promo && (!config.paymentLinkId || link !== config.paymentLinkId)) return false;
  if (promo && session.livemode !== true) throw new Error('First-month promo checkout is not live');
  // Let Stripe retry pending/failed deliveries; do not enqueue onboarding for unpaid checkout.
  if (session.payment_status !== 'paid') return true;
  const listed = await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 });
  const valid = promo
    ? listed.has_more !== true && validFirstMonthPromoCheckout(session, listed.data)
    : validReturnCheckout(session, listed.data, config);
  if (!valid) throw new Error('Return offer payment does not match approved pricing');
  const subscriptionId = stripeObjectId(session.subscription);
  if (!subscriptionId) throw new Error('Return subscription missing');
  const sub = await stripe.subscriptions.retrieve(subscriptionId);
  const customerId = stripeObjectId(session.customer);
  if (stripeObjectId(sub.customer) !== customerId) throw new Error('Subscription customer mismatch');
  const items = sub.items?.data ?? [];
  const monthlyMatches = promo
    ? sub.id === subscriptionId && sub.livemode === true && sub.items?.has_more !== true
      && validFirstMonthPromoSubscriptionLine(items[0])
    : items[0]?.price?.id === config.monthlyPriceId;
  if (!['trialing','active'].includes(sub.status) || !sub.trial_start || sub.trial_end - sub.trial_start !== 30 * 86400
    || items.length !== 1 || !monthlyMatches) {
    throw new Error('Return subscription terms mismatch');
  }
  const email = (session.customer_details?.email || session.customer_email || '').trim().toLowerCase();
  if (!email || !customerId) throw new Error('Return billing identity missing');
  const end = subscriptionEnd(sub);
  if (!end) throw new Error('Return subscription expiry missing');
  const { error } = await db.rpc('record_vault_return_payment', {
    p_subscription: sub.id, p_checkout: session.id, p_customer: customerId, p_email: email,
    p_status: sub.status, p_end: new Date(end * 1000).toISOString(),
  });
  if (error) throw error;
  if (afterCommit) { try { await afterCommit(sub.id); } catch { /* worker retries */ } }
  return true;
}

export const RETURN_VALID_STATUSES = ['trialing', 'active'];

/**
 * Mirrors Stripe status/expiry onto the verified return membership. When the
 * membership can no longer grant access (canceled/unpaid/expired), `onEnded`
 * removes the cached paid role label for the bound account; the database
 * entitlement (vault_access_for_user) already denies access on its own.
 */
export async function syncReturnSubscription(sub: any, db: any, onEnded?: (authUserId: string, email: string | null) => Promise<unknown>, now = Date.now()): Promise<{ source: string | null } | null> {
  // Only subscriptions with an independently verified $1.99 checkout can use this path.
  const end = subscriptionEnd(sub);
  const row: any = { status: sub.status, updated_at: new Date().toISOString() };
  if (end) row.access_until = new Date(end * 1000).toISOString();
  const res = await db.from('vault_return_memberships').update(row).eq('stripe_subscription_id', sub.id).select('auth_user_id,email,access_until,source');
  if (res.error) throw res.error;
  const m = res.data?.[0];
  const bound = m ? { source: (m.source as string) ?? null } : null;
  if (!onEnded || !m?.auth_user_id) return bound;
  const ended = !RETURN_VALID_STATUSES.includes(sub.status) || Date.parse(m.access_until) <= now;
  if (ended) await onEnded(m.auth_user_id, m.email ?? null);
  return bound;
}
