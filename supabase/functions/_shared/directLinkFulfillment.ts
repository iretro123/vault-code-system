/* eslint-disable @typescript-eslint/no-explicit-any */
// The external Vault Trading Academy Stripe Payment Link is not a GHL order.
// Verify its paid Checkout Session and current Stripe subscription before
// creating the same return membership + durable onboarding outbox row used by
// the existing paid-return offer. No invoice/renewal event calls this function.
import { subscriptionEnd } from "./returnOffer.ts";

export const DIRECT_LINK_APPROVED = {
  paymentLinkId: "plink_1UhshvAMsd1FtcvLUYqT19fC",
  priceId: "price_1UhshgAMsd1FtcvLz9SbsgAT",
  productId: "prod_VjLOqaYROSVLuV",
} as const;

const id = (value: any): string | null => typeof value === "string" ? value : (value?.id ?? null);
const emailOf = (value: unknown) => String(value ?? "").trim().toLowerCase();

/** Once a verified direct-link membership exists, renewals only sync that row. */
export function isDirectLinkSubscription(subscription: any): boolean {
  return subscription?.items?.data?.length === 1 &&
    subscription.items.data[0]?.price?.id === DIRECT_LINK_APPROVED.priceId;
}

function validPaidCheckout(session: any, lines: any[]): boolean {
  const line = lines.length === 1 ? lines[0] : null;
  const price = line?.price;
  return session.livemode === true && session.status === "complete" &&
    session.mode === "subscription" && session.payment_status === "paid" &&
    session.currency === "usd" && session.amount_subtotal === 9900 && session.amount_total === 9900 &&
    (session.total_details?.amount_discount ?? 0) === 0 &&
    line?.quantity === 1 && line.amount_subtotal === 9900 && line.amount_total === 9900 &&
    price?.id === DIRECT_LINK_APPROVED.priceId && id(price?.product) === DIRECT_LINK_APPROVED.productId &&
    price.unit_amount === 9900 && price.currency === "usd" && price.type === "recurring" &&
    price.recurring?.interval === "month" && price.recurring?.interval_count === 1 &&
    !price.recurring?.trial_period_days;
}

function validActiveSubscription(subscription: any, subscriptionId: string, customerId: string): boolean {
  const items = subscription?.items?.data ?? [];
  const price = items.length === 1 ? items[0]?.price : null;
  return subscription?.id === subscriptionId && subscription.livemode === true &&
    id(subscription.customer) === customerId && subscription.status === "active" &&
    subscription.trial_start == null && subscription.trial_end == null &&
    subscription.items?.has_more !== true && items.length === 1 && items[0].quantity === 1 &&
    price?.id === DIRECT_LINK_APPROVED.priceId && id(price.product) === DIRECT_LINK_APPROVED.productId &&
    price.unit_amount === 9900 && price.currency === "usd" && price.type === "recurring" &&
    price.recurring?.interval === "month" && price.recurring?.interval_count === 1 &&
    !price.recurring?.trial_period_days;
}

/** false = unrelated link; true = this link was handled (including unpaid). */
export async function fulfillDirectLinkCheckout(
  session: any,
  stripe: any,
  db: any,
  afterCommit?: (subscriptionId: string) => Promise<unknown>,
): Promise<boolean> {
  if (id(session.payment_link) !== DIRECT_LINK_APPROVED.paymentLinkId) return false;
  if (session.livemode !== true) throw new Error("Direct link checkout is not live");
  // async_payment_succeeded is the later paid event for delayed payment methods.
  if (session.payment_status !== "paid") return true;

  const lines = (await stripe.checkout.sessions.listLineItems(session.id, { limit: 100 })).data;
  if (!validPaidCheckout(session, lines)) throw new Error("Direct link payment does not match approved pricing");

  const subscriptionId = id(session.subscription);
  const customerId = id(session.customer);
  const checkoutEmail = emailOf(session.customer_details?.email || session.customer_email);
  if (!subscriptionId || !customerId || !checkoutEmail) throw new Error("Direct link billing identity missing");

  const [subscription, customer] = await Promise.all([
    stripe.subscriptions.retrieve(subscriptionId),
    stripe.customers.retrieve(customerId),
  ]);
  if (!validActiveSubscription(subscription, subscriptionId, customerId)) {
    throw new Error("Direct link subscription terms mismatch");
  }
  const customerEmail = emailOf(customer?.email);
  if (customer?.deleted || !customerEmail || customerEmail !== checkoutEmail) {
    throw new Error("Direct link customer email mismatch");
  }
  const end = subscriptionEnd(subscription);
  if (!end) throw new Error("Direct link subscription expiry missing");

  // Subscription and checkout IDs are database uniqueness keys. Replays keep
  // the original membership and never reset a sent onboarding outbox row.
  const { error } = await db.rpc("record_vault_return_payment", {
    p_subscription: subscription.id,
    p_checkout: session.id,
    p_customer: customerId,
    p_email: customerEmail,
    p_status: subscription.status,
    p_end: new Date(end * 1000).toISOString(),
  });
  if (error) throw error;
  if (afterCommit) {
    try { await afterCommit(subscription.id); } catch { /* durable worker retries */ }
  }
  return true;
}
