import { describe, expect, it, vi } from 'vitest';
import { FIRST_MONTH_PROMO } from '../../supabase/functions/_shared/returnOffer';
import { fulfillReturnCheckout } from '../../supabase/functions/_shared/returnFulfillment';

const promo = FIRST_MONTH_PROMO;
const legacy = { paymentLinkId: 'plink_legacy', introPriceId: 'price_legacy', monthlyPriceId: promo.monthlyPriceId };

function fixture() {
  const session = {
    id: 'cs_paid', livemode: true, status: 'complete', payment_status: 'paid',
    payment_link: promo.paymentLinkId, currency: 'usd', mode: 'subscription',
    amount_total: 4999, amount_subtotal: 4999, total_details: { amount_discount: 0 },
    subscription: 'sub_paid', customer: 'cus_paid', customer_details: { email: ' BUYER@example.com ' },
  };
  const monthly = {
    quantity: 1, amount_total: 0, amount_subtotal: 0,
    price: { id: promo.monthlyPriceId, product: promo.monthlyProductId, currency: 'usd',
      unit_amount: 9900, type: 'recurring', recurring: { interval: 'month', interval_count: 1 } },
  };
  const intro = {
    quantity: 1, amount_total: 4999, amount_subtotal: 4999,
    price: { id: promo.introPriceId, product: promo.introProductId, currency: 'usd',
      unit_amount: 4999, type: 'one_time', recurring: null },
  };
  const sub = {
    id: 'sub_paid', customer: 'cus_paid', livemode: true, status: 'trialing',
    trial_start: 1797813570, trial_end: 1800405570,
    items: { data: [{ quantity: 1, price: monthly.price }], has_more: false },
  };
  const stripe = {
    checkout: { sessions: { listLineItems: vi.fn().mockResolvedValue({ data: [intro, monthly], has_more: false }) } },
    subscriptions: { retrieve: vi.fn().mockResolvedValue(sub) },
  };
  const db = { rpc: vi.fn().mockResolvedValue({ error: null }) };
  return { session, monthly, intro, sub, stripe, db };
}

describe('live $49.99 first-month Stripe checkout', () => {
  it('uses the production return entry point and starts onboarding after the durable write', async () => {
    const { session, stripe, sub, db } = fixture();
    const after = vi.fn(async () => { expect(db.rpc).toHaveBeenCalledOnce(); });
    expect(await fulfillReturnCheckout(session, stripe, db, legacy, after)).toBe(true);
    expect(db.rpc).toHaveBeenCalledWith('record_vault_return_payment', {
      p_subscription: 'sub_paid', p_checkout: 'cs_paid', p_customer: 'cus_paid',
      p_email: 'buyer@example.com', p_status: 'trialing', p_end: new Date(sub.trial_end * 1000).toISOString(),
    });
    expect(after).toHaveBeenCalledExactlyOnceWith('sub_paid');
  });

  it('does not enqueue for an unpaid checkout or another link with the same prices', async () => {
    const { session, stripe, db } = fixture();
    expect(await fulfillReturnCheckout({ ...session, payment_status: 'unpaid' }, stripe, db, legacy)).toBe(true);
    expect(await fulfillReturnCheckout({ ...session, payment_link: 'plink_other' }, stripe, db, legacy)).toBe(false);
    expect(stripe.checkout.sessions.listLineItems).not.toHaveBeenCalled();
    expect(db.rpc).not.toHaveBeenCalled();
  });

  it.each([
    { livemode: false }, { status: 'open' }, { amount_total: 199 }, { amount_subtotal: 5999 },
    { total_details: { amount_discount: 1000 } }, { mode: 'payment' }, { currency: 'eur' },
  ])('fails closed on mismatching checkout %j', async (patch) => {
    const { session, stripe, db } = fixture();
    await expect(fulfillReturnCheckout({ ...session, ...patch }, stripe, db, legacy)).rejects.toThrow();
    expect(db.rpc).not.toHaveBeenCalled();
  });

  it.each([
    { id: 'sub_other' }, { customer: 'cus_other' }, { status: 'canceled' }, { livemode: false },
    { trial_end: 1797813571 }, { items: { data: [{ quantity: 2 }] } },
  ])('fails closed on mismatching subscription %j', async (patch) => {
    const { session, stripe, sub, db } = fixture();
    stripe.subscriptions.retrieve.mockResolvedValue({ ...sub, ...patch });
    await expect(fulfillReturnCheckout(session, stripe, db, legacy)).rejects.toThrow();
    expect(db.rpc).not.toHaveBeenCalled();
  });

  it('rejects wrong product even with the expected price and amount', async () => {
    const { session, monthly, intro, stripe, db } = fixture();
    stripe.checkout.sessions.listLineItems.mockResolvedValue({
      data: [monthly, { ...intro, price: { ...intro.price, product: 'prod_other' } }], has_more: false,
    });
    await expect(fulfillReturnCheckout(session, stripe, db, legacy)).rejects.toThrow('approved pricing');
    expect(db.rpc).not.toHaveBeenCalled();
  });

  it('leaves retry to Stripe if the membership/outbox write fails', async () => {
    const { session, stripe, db } = fixture();
    const after = vi.fn();
    db.rpc.mockResolvedValue({ error: new Error('db unavailable') });
    await expect(fulfillReturnCheckout(session, stripe, db, legacy, after)).rejects.toThrow('db unavailable');
    expect(after).not.toHaveBeenCalled();
  });
});
