import { describe, expect, it, vi } from 'vitest';
import { DIRECT_LINK_APPROVED, fulfillDirectLinkCheckout, isDirectLinkSubscription } from '../../supabase/functions/_shared/directLinkFulfillment';
import { attemptImmediateOnboarding, backoffMs, type Job, type OutboxStore } from '../../supabase/functions/_shared/returnOnboarding';

const END = 1805184000;
function fixture() {
  const price: any = {
    id: DIRECT_LINK_APPROVED.priceId,
    product: DIRECT_LINK_APPROVED.productId,
    unit_amount: 9900,
    currency: 'usd',
    type: 'recurring',
    recurring: { interval: 'month', interval_count: 1, trial_period_days: null },
  };
  const session: any = {
    id: 'cs_direct_paid', livemode: true, status: 'complete', payment_link: DIRECT_LINK_APPROVED.paymentLinkId,
    mode: 'subscription', payment_status: 'paid', currency: 'usd', amount_subtotal: 9900, amount_total: 9900,
    total_details: { amount_discount: 0 }, subscription: 'sub_direct_paid', customer: 'cus_direct_paid',
    customer_details: { email: ' BUYER@EXAMPLE.COM ' },
  };
  const line: any = { quantity: 1, amount_subtotal: 9900, amount_total: 9900, price: { ...price } };
  const subscription: any = {
    id: 'sub_direct_paid', livemode: true, customer: 'cus_direct_paid', status: 'active', trial_start: null, trial_end: null,
    items: { has_more: false, data: [{ quantity: 1, current_period_end: END, price: { ...price } }] },
  };
  const stripe = {
    checkout: { sessions: { listLineItems: vi.fn().mockResolvedValue({ data: [line] }) } },
    subscriptions: { retrieve: vi.fn().mockResolvedValue(subscription) },
    customers: { retrieve: vi.fn().mockResolvedValue({ id: 'cus_direct_paid', email: 'buyer@example.com' }) },
  };
  const db = { rpc: vi.fn().mockResolvedValue({ error: null }) };
  return { session, line, subscription, stripe, db };
}

describe('exact live Vault Trading Academy Payment Link', () => {
  it('uses the actual live link, membership price, and product', () => {
    expect(DIRECT_LINK_APPROVED).toEqual({
      paymentLinkId: 'plink_1UhshvAMsd1FtcvLUYqT19fC',
      priceId: 'price_1UhshgAMsd1FtcvLz9SbsgAT',
      productId: 'prod_VjLOqaYROSVLuV',
    });
  });

  it('records a validated paid buyer with normalized checkout email and queues onboarding after commit', async () => {
    const f = fixture(); const afterCommit = vi.fn();
    await expect(fulfillDirectLinkCheckout(f.session, f.stripe, f.db, afterCommit)).resolves.toBe(true);
    expect(f.db.rpc).toHaveBeenCalledWith('record_vault_return_payment', {
      p_subscription: 'sub_direct_paid', p_checkout: 'cs_direct_paid', p_customer: 'cus_direct_paid',
      p_email: 'buyer@example.com', p_status: 'active', p_end: new Date(END * 1000).toISOString(),
    });
    expect(afterCommit).toHaveBeenCalledWith('sub_direct_paid');
  });

  it('leaves a wrong payment link to the existing handlers', async () => {
    const f = fixture(); f.session.payment_link = 'plink_other';
    await expect(fulfillDirectLinkCheckout(f.session, f.stripe, f.db)).resolves.toBe(false);
    expect(f.stripe.checkout.sessions.listLineItems).not.toHaveBeenCalled();
    expect(f.db.rpc).not.toHaveBeenCalled();
  });

  it.each(['unpaid', 'no_payment_required'])('handles but never provisions an unpaid checkout: %s', async payment_status => {
    const f = fixture(); f.session.payment_status = payment_status;
    await expect(fulfillDirectLinkCheckout(f.session, f.stripe, f.db)).resolves.toBe(true);
    expect(f.stripe.checkout.sessions.listLineItems).not.toHaveBeenCalled();
    expect(f.db.rpc).not.toHaveBeenCalled();
  });

  it('replays with stable checkout/subscription dedupe keys and never fails payment if onboarding delivery fails', async () => {
    const f = fixture(); const afterCommit = vi.fn().mockRejectedValue(new Error('CRM unavailable'));
    await expect(fulfillDirectLinkCheckout(f.session, f.stripe, f.db, afterCommit)).resolves.toBe(true);
    await expect(fulfillDirectLinkCheckout(f.session, f.stripe, f.db, afterCommit)).resolves.toBe(true);
    expect(f.db.rpc).toHaveBeenCalledTimes(2);
    expect(f.db.rpc.mock.calls[0]).toEqual(f.db.rpc.mock.calls[1]);
  });

  const invalid: [string, (f: ReturnType<typeof fixture>) => void][] = [
    ['test-mode checkout', f => { f.session.livemode = false; }],
    ['incomplete checkout', f => { f.session.status = 'open'; }],
    ['wrong amount', f => { f.session.amount_total = 199; }],
    ['discount', f => { f.session.total_details.amount_discount = 100; }],
    ['wrong checkout price', f => { f.line.price.id = 'price_other'; }],
    ['wrong product', f => { f.line.price.product = 'prod_other'; }],
    ['extra line item', f => { f.stripe.checkout.sessions.listLineItems.mockResolvedValue({ data: [f.line, f.line] }); }],
    ['inactive subscription', f => { f.subscription.status = 'past_due'; }],
    ['trial subscription', f => { f.subscription.trial_start = 1800000000; f.subscription.trial_end = END; }],
    ['wrong subscription price', f => { f.subscription.items.data[0].price.id = 'price_other'; }],
    ['subscription customer mismatch', f => { f.subscription.customer = 'cus_other'; }],
    ['customer email mismatch', f => { f.stripe.customers.retrieve.mockResolvedValue({ email: 'other@example.com' }); }],
    ['missing subscription expiry', f => { f.subscription.items.data[0].current_period_end = null; }],
  ];
  it.each(invalid)('rejects %s without membership or onboarding', async (_name, mutate) => {
    const f = fixture(); mutate(f); const afterCommit = vi.fn();
    await expect(fulfillDirectLinkCheckout(f.session, f.stripe, f.db, afterCommit)).rejects.toThrow();
    expect(f.db.rpc).not.toHaveBeenCalled(); expect(afterCommit).not.toHaveBeenCalled();
  });

  it('sends the setup trigger once across a duplicate checkout, worker retry, and renewal', async () => {
    const f = fixture();
    let job: Job = { stripe_subscription_id: 'sub_direct_paid', email: 'buyer@example.com', state: 'pending', attempts: 0, next_attempt_at: new Date().toISOString(), locked_until: null };
    const membership = { paid_at: new Date().toISOString(), status: 'active', access_until: new Date(END * 1000).toISOString() };
    const store: OutboxStore = {
      getJob: async () => ({ ...job }),
      tryLease: async (candidate, now) => {
        if (job.state === 'sent' || job.attempts !== candidate.attempts || (job.locked_until && Date.parse(job.locked_until) >= now.getTime())) return null;
        job = { ...job, state: 'processing', attempts: job.attempts + 1, locked_until: new Date(now.getTime() + 300000).toISOString() };
        return { ...job };
      },
      getMembership: async () => membership,
      markSent: async () => { job = { ...job, state: 'sent', locked_until: null }; },
      markRetry: async (_sub, attempts, _error, now) => { job = { ...job, state: 'pending', locked_until: null, next_attempt_at: new Date(now.getTime() + backoffMs(attempts)).toISOString() }; },
      markWithheld: async () => { job = { ...job, state: 'pending', locked_until: null, next_attempt_at: 'infinity' }; },
    };
    const crm = vi.fn(async (url: string) => new Response(JSON.stringify(url.endsWith('/upsert') ? { contact: { id: 'contact_1' } } : {}), { status: 200 }));
    const env = { enabled: true, ghlKey: 'test-key', locationId: 'G56txqjwbZBWWHuZmfo7' };
    const deliver = () => attemptImmediateOnboarding(store, 'sub_direct_paid', env, crm as any);

    await fulfillDirectLinkCheckout(f.session, f.stripe, f.db, deliver);
    expect(job.state).toBe('sent');
    await fulfillDirectLinkCheckout(f.session, f.stripe, f.db, deliver); // webhook replay
    await deliver(); // retry worker
    membership.access_until = new Date((END + 31 * 86400) * 1000).toISOString(); // active renewal
    await deliver();
    expect(crm).toHaveBeenCalledTimes(2); // one contact upsert + one trigger tag, never another setup email
    const calls = crm.mock.calls as unknown as [string, RequestInit][];
    expect(String(calls[1]?.[1].body)).toContain('vault-reactivation-paid');
    expect(String(calls[0]?.[1].body)).not.toMatch(/dnd|unsubscribe/i);
  });

  it('recognizes only the direct-link subscription for renewal-only synchronization', () => {
    const f = fixture();
    expect(isDirectLinkSubscription(f.subscription)).toBe(true);
    expect(isDirectLinkSubscription({ ...f.subscription, items: { data: [{ price: { id: 'price_other' } }] } })).toBe(false);
  });
});
