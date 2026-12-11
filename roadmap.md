# Live Stripe Payment Link onboarding

- [x] Inspect the exact live payment link, production webhook, return onboarding worker, price handling, logs, and existing outbox evidence
- [x] Fix the proven failure: the exact link's live $99 price was unknown, so its paid checkout never created a membership/outbox row
- [x] Test unpaid sessions, wrong links, duplicate webhooks, renewals, both existing GHL $99 prices, and the direct link's own $99 price without charges or fake live entitlements
- [x] Deploy the corrected stripe-webhook; source SHA-256 7d2d71704f97c70fcc78cbebd1a4d82a0f1eeba2a200cb2600bc286b08f2394e
- [ ] Verify the existing real paid subscription is queued by a genuine Stripe retry; blocked awaiting delivery. The 15-minute watch ended without a membership/outbox row, and the original event still shows its pre-repair unknown-price failure. No replay or fake entitlement was created.
- [x] Report root cause, changed files, deployment status, test evidence, and the absence of real delivery evidence

# Mobile density and readability

## Cloud availability

- [x] Resume the paused Lovable Cloud backend on owner request
- [ ] Confirm members can sign in on the published site after the pause (refresh tokens issued before the pause were rejected)

## $99 checkout price allowlist

- [x] Accept both live $99 prices so a $99 buyer is never charged without access
- [x] Deploy the widened payment handler to production with the authorized direct-link repair

## Live Stripe access restoration

- [x] Verify Meghan Germino's live Stripe trial and restored access on the published Learn screen
- [x] Restore canonical trial eligibility live without falsifying Stripe status; confirm payment lock is off
- [x] Verify active/trial rules, 27 regression assertions, and live scheduled sync/sweep runs
- [ ] Verify/repair 22 older active records outside the canonical Stripe branch — missing valid subscription/customer/product evidence; no blanket access grant

- [x] Audit Home, Learn, curriculum/player, Live, Community/DM, Settings, Support/Coach
- [x] Apply focused mobile-only spacing, typography, wrapping, and touch-target fixes
  - [x] Reduce measured Home feature/welcome/setup heights at 320px and 375px
  - [x] Bring Live join action into the first 667px viewport where content permits
- [x] Add regression checks for mobile density, 200% text, keyboard, and bottom navigation
- [x] Verify automated tests and preview compilation; platform commit pending turn completion

# Online member profile dismissal

- [x] Anchor the selected member profile in a collision-aware overlay
- [x] Add accessible close controls to loaded, loading, and error states
- [x] Verify Close, Escape, outside press, member switching, route changes, focus return, and viewport bounds
- [x] Run focused tests, preview compilation, and desktop/mobile visual checks without publishing

# Stripe purchase disclosures and GHL readiness

- [ ] Correct current-payment statements in Privacy and Terms; inspect Billing without changing behavior
- [ ] Audit both native GHL offers and run focused fulfillment regression tests
- [ ] Check sanitized deployed-function and retry/outbox evidence without dispatching jobs
- [ ] Report actual alert services, deployment limitations, revision IDs, and remaining blockers
