// A paid introduction is not a free trial. All checks fail closed.
export const RETURN_CAMPAIGN = 'vault_return_199_30d';
export type ReturnConfig = { paymentLinkId: string; monthlyPriceId: string; introPriceId: string };
export function validReturnCheckout(s: any, lines: any[], config: ReturnConfig): boolean {
  if (!config.paymentLinkId || !config.monthlyPriceId || !config.introPriceId) return false;
  const link = typeof s.payment_link === 'string' ? s.payment_link : s.payment_link?.id;
  const monthly = lines.find(l => l.price?.id === config.monthlyPriceId);
  const intro = lines.find(l => l.price?.id === config.introPriceId);
  return link === config.paymentLinkId && s.mode === 'subscription' && s.payment_status === 'paid'
    && s.currency === 'usd' && s.amount_total === 199 && lines.length === 2
    && monthly?.quantity === 1 && intro?.quantity === 1
    && monthly.price.unit_amount === 9900 && monthly.price.currency === 'usd'
    && monthly.price.recurring?.interval === 'month' && monthly.price.recurring?.interval_count === 1
    && intro.price.unit_amount === 199 && intro.price.currency === 'usd' && !intro.price.recurring;
}
// The $49.99 campaign uses its own link and intro product. Never infer
// fulfillment from campaign metadata or broaden the $1.99 verifier.
export const FIRST_MONTH_PROMO = {
  paymentLinkId: 'plink_1Uo4ZmAMsd1FtcvLZxd8fYXR',
  introPriceId: 'price_1Uo4YbAMsd1FtcvLDLbgKIdv',
  introProductId: 'prod_Vpk2KDz0Fwu93U',
  monthlyPriceId: 'price_1U4NQUAMsd1FtcvLpUOiFYD3',
  monthlyProductId: 'prod_V4WTjozZfH9H82',
  introAmount: 4999,
} as const;

export const stripeObjectId = (value: any): string | undefined =>
  typeof value === 'string' ? value : value?.id;

export function validFirstMonthPromoSubscriptionLine(line: any): boolean {
  const price = line?.price;
  return line?.quantity === 1 && price?.id === FIRST_MONTH_PROMO.monthlyPriceId
    && stripeObjectId(price.product) === FIRST_MONTH_PROMO.monthlyProductId
    && price.unit_amount === 9900 && price.currency === 'usd'
    && price.recurring?.interval === 'month' && price.recurring?.interval_count === 1;
}

export function validFirstMonthPromoCheckout(s: any, lines: any[]): boolean {
  const monthly = lines.find(l => l.price?.id === FIRST_MONTH_PROMO.monthlyPriceId);
  const intro = lines.find(l => l.price?.id === FIRST_MONTH_PROMO.introPriceId);
  return stripeObjectId(s.payment_link) === FIRST_MONTH_PROMO.paymentLinkId
    && s.livemode === true && s.status === 'complete' && s.mode === 'subscription'
    && s.payment_status === 'paid' && s.currency === 'usd'
    && s.amount_total === FIRST_MONTH_PROMO.introAmount
    && s.amount_subtotal === FIRST_MONTH_PROMO.introAmount
    && (s.total_details?.amount_discount ?? 0) === 0
    && lines.length === 2
    && validFirstMonthPromoSubscriptionLine(monthly)
    && monthly.amount_subtotal === 0 && monthly.amount_total === 0
    && intro?.quantity === 1 && intro.amount_subtotal === FIRST_MONTH_PROMO.introAmount
    && intro.amount_total === FIRST_MONTH_PROMO.introAmount
    && stripeObjectId(intro.price.product) === FIRST_MONTH_PROMO.introProductId
    && intro.price.currency === 'usd' && intro.price.unit_amount === FIRST_MONTH_PROMO.introAmount
    && intro.price.type === 'one_time' && !intro.price.recurring;
}

export function returnAccessValid(r: any, now = Date.now()): boolean {
  return !!r?.paid_at && ['active', 'trialing'].includes(r.status)
    && Number.isFinite(Date.parse(r.access_until)) && Date.parse(r.access_until) > now;
}
export function subscriptionEnd(s: any): number | null {
  const ends = s.items?.data?.map((i: any) => i.current_period_end).filter((n: any) => typeof n === 'number') || [];
  return s.status === 'trialing' ? s.trial_end : (s.current_period_end || (ends.length ? Math.min(...ends) : null));
}
