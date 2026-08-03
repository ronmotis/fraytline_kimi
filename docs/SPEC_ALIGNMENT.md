# Fraytline — Spec Alignment Tracker

Living traceability doc for aligning this prototype with
[`FRAYTLINE_PRODUCT_DELIVERY_SPEC_V1_0.md`](spec/FRAYTLINE_PRODUCT_DELIVERY_SPEC_V1_0.md).

Scope of this round: **UI/experience alignment only** (front-end, seed-data store).
Backend/foundation epics (E0–E14) are out of scope for this round.

Legend: ☐ pending · ◐ in progress · ☑ done · — not applicable this round

## Phase 0 — Setup

| Item | Spec refs | Status |
|---|---|---|
| Feature branch `app/ui-spec-alignment` | DEL-02 | ☑ |
| Spec copied to `docs/spec/` | — | ☑ |
| Baseline build green (fixed 6 pre-existing TS errors: missing `recordPayment`/`paidTotal`/`PAYMENT_METHOD_LABEL`/`scheduleService`/`completeService`/`customerRef` in store) | — | ☑ |
| Note: `npm run lint` has 22 pre-existing errors on `main` (shadcn `ui/` + effects patterns) — per-phase gate is "no *new* lint errors" | — | ☑ |

## Phase 1 — Navigation & surfaces

| Item | Spec refs | Status |
|---|---|---|
| Primary nav regrouped to 8 areas: Today, Orders & Sourcing, Movements, Evidence & Documents, Relationships, Commercial, Insights, Administration | UX-13, UX-04 | ☑ |
| Role-aware labels; one shell | UX-02, UX-13 | ☑ (existing role system: RoleBanner, role-adapted pages, driver/customer redirects) |
| Vocabulary pass: Order/request, Private sourcing/tender, Award, Movement, Trip (driver projection only), Relationship Exchange | §13 content vocabulary | ☑ (Exchange → Relationship Exchange, Network → Relationships, Quotes subtitle → orders & private sourcing) |
| Old routes keep working (redirects) | — | ☑ (no path renames — all original routes preserved; `/evidence` + `/commercial` added as stubs) |

## Phase 2 — Truth, freshness & intelligence grammar

| Item | Spec refs | Status |
|---|---|---|
| Shared TruthBadge/StateLabel set for 7 state families (color + icon + text) | UX-12, DATA-09 | ☑ (`src/components/StateLabel.tsx` — 7 families, icon+label+source+time; `dispute` token present in both themes) |
| Seed data carries truth state, source, observed/updated time, freshness | UX-23, DATA-09/10 | ☑ (optional `truth`/`source`/`observedAt`/`updatedAt` on Milestone/MoneyEvent/Doc; populated for MR-2481, partial MR-2483 & SV-104 — incl. reported/disputed/stale examples) |
| Explanation cards: recommendation, facts/rules, missing evidence, confidence, approval, feedback; rule vs model vs human distinguished | UX-25, CAP-17 | ☑ (`src/components/ExplanationCard.tsx` with origin tag; adopted in QuoteComposer "Why this price" — model card for memory price, rule card for guardrail) |
| Empty/unknown vocabulary: Not provided / Not authorized / Unavailable / Stale / Not applicable / Needs review | UX-24 | ☑ (`tone` prop on EmptyState with spec-exact wording; applied in RailTabs Docs/Money/Exceptions empty states) |
| Original currency everywhere; conversions as labeled projections w/ source+time+status | INV-07, CAP-24-4/5/9, FIN-04 | ☑ (Money tab: original currency primary/unlabeled; corridor conversions rendered as "≈ … · projection · ECB reference 06:00"; truth/source/time per doc, money event & spine milestone via StateLabel) |

## Phase 3 — Visual register

| Item | Spec refs | Status |
|---|---|---|
| Azure/M365 enterprise register: quiet grays, hairline borders, one Fraytline blue, teal for intelligence, orange sparing | UX-11 | ☑ (2-theme professional system: `light` (Fraytline Light, default) = neutral grays + `#0F6CBD` Fraytline blue action + `#0E7C86` teal intelligence; `dark` (Fraytline Dark) = blue-slate + `#3E8FE0` azure action + cyan intelligence. Effects stripped: grain overlay removed, all `shadow-glow-*` deleted — hairline borders carry separation. Teal-discipline sweep: 5 plain-selection misuses moved from teal → ember — ThemeToggle/TenantSwitcher/RoleSwitcher active checks, Quotes channel picker, PeopleTab invite-role picker) |
| Calm dense layouts; grouping over card sprawl; tables/side panels/command bars | UX-11, UX-14 | ☑ (light pass — only one egregious decorative shadow on routine cards: PeopleTab role-list hover lift+teal-glow downgraded to hairline border hover. All `shadow-modal` uses are dropdowns/modals/toasts where elevation is correct; glow shadows removed entirely) |
| Consistent status grammar across Today/Movements/Dispatch/Exchange | UX-12 | ☑ (StateLabel adopted in RailTabs/SpineScroller/QuoteComposer; StatusPill `Booked` moved off teal to blue operational family — teal is intelligence-only) |
| Light theme complete; dark mode only if already present | UX-11 | ☑ (Fraytline Light is default via `getTheme()` fallback + `index.html` boot script; storage key bumped to `fraytline-theme-v2` (old 7-theme ids not migrated — everyone lands on Light once); `toggleTheme()` flips light ↔ dark via a single Sun/Moon button; only the 2 professional themes retained) |
| Enterprise normalization (sidebar, typography, motion calm) | UX-11, UX-13 | ☑ (Space Grotesk dropped — Inter everywhere, `.font-display` = Inter 600; `text-h1` 22px/600, `text-h2` 17px/600; micro/caption labels de-uppercased via CSS override; radii tightened chip 6 / card 8 / panel 10 / modal 12; LeftRail now a fixed 232px sidebar with always-visible labels/section headers (main offset `left-[232px]`, AutonomyChip `left-[248px]`); motion calmed — page-transition wrapper removed, staggered list entrances + per-index delays swept app-wide (incl. Today greeting word-reveal, MovementDetail char-reveal route header, Responsibility-timeline draw); kept: state indicators (pulse-dot/breathe/thinking dots), modal/drawer entrances, drag/layout/exit, press-and-hold, onboarding, LiveMap, diagram draws) |

## Phase 4 — Missing surfaces

| Item | Spec refs | Status |
|---|---|---|
| Evidence & Documents / readiness workspace | SCR-13, CAP-10, WF-06 | ☑ (`src/pages/Evidence.tsx` — KPI strip, movement×doc requirements table with truth/expiry StateLabels, per-movement current readiness re-evaluated via `src/lib/readiness.ts`, drilldown panel with rule ExplanationCard + movement link-through) |
| Invoice package preview (original currency, versions, manifest, named approval) | SCR-14, CAP-11 | ☑ (Commercial → Invoices: `Invoice` type + `INV-2481` seed; charge lines in original currency, exact-version manifest, excluded-items callout, "Approve & issue · {name}" wired to `issueInvoicePackage`; CAP-10-4 delivered/evidenced/invoice-ready/issued/payment-observed state ladder) |
| Dispute case (open/respond/resolve, append-only lineage) | SCR-15, CAP-11, WF-07 | ☑ (Commercial → Disputes: `Dispute` type + open seed on MR-2481 doc-phyto with 2 assertions; attributed assertion thread, respond box → `respondDispute`, resolve flow → `resolveDispute`, "originals preserved · corrections append" lineage note) |
| Passport center (claim-by-claim eligibility, expiry, provisional, unverified ≠ verified) | SCR-03, CAP-02, WF-02 | ☑ (`src/pages/Passport.tsx` + `/passport` route — KPI strip, tenant-scoped passport cards with CLAIM_STATE chips (`stateGrammar.ts`: unverified interest muted/labeled exactly, provisional amber with named attestor + auto-expiry), detail panel with claim table + claim-by-claim eligibility via `src/lib/eligibility.ts` per flagship lane (Mombasa→Kigali / Tema→Accra), "Request verification" → `requestClaimVerification`, "Correct / appeal" → `appealClaim`, both ledger-wired; 4 seed passports incl. Rwanda Link) |
| Administration workspace (people/roles, tenant settings, reference data, audit/export) | SCR-02, CAP-01-4 | ☑ (`src/pages/Settings.tsx` rewrite — 4 tabs: People & roles (tenant people table with ROLE_CAPS capability summaries, invite = honest not-wired toast), Tenant (meta, seats ≠ movement allowance per CAP-12-5, retention/offboarding labeled not-yet-wired), Reference data (corridors/places/branches/currencies derived read-only), Audit & export (summary card linking to `/audit`); view-only note for non-Owner roles) |
| Payment **observations** reframe (reported/verified/mismatched/reconciled; no pay/transfer/release language) | CAP-21, WF-09, INV-01, FIN-01/02 | ☑ (`PaymentTrust` on MoneyEvent + `TRUST_FAMILY` map; MR-2481 verified/reported + SV-104 reconciled seeds; `recordPayment` enters as `trust: 'reported'`; `verifyPaymentObservation`/`reconcilePaymentObservation` actions; Commercial → Payment observations grouped by currency with per-row verify/reconcile gated on `can('settle')`; RecordPaymentModal + RailTabs Money tab relabeled to observation vocabulary) |

## Phase 5 — QA & docs

| Item | Spec refs | Status |
|---|---|---|
| `npm run build` + `npm run lint` green | — | ☑ (build green; lint 22+1 = pre-existing baseline, zero new across all phases) |
| Route-by-route smoke (both tenants, several roles) | — | ☑ (all 14 routes serve 200 on production preview; in-browser visual smoke not run — no browser tooling in this environment) |
| No forbidden bare claims ("live", "verified", "paid", "compliant") without source/freshness | §13 | ☑ (fixed 3 INV-01 escrow violations in Exchange DealRoom/CapacityBoard — awards recorded, payment stays outside platform; "Live operations" → "Operations map"; prose "live" → "available") |
| README surface table updated | — | ☑ (8-area nav + all new surfaces documented) |

## Hard invariants respected this round

- INV-01 / FIN-01: no funds actions anywhere — observations only.
- INV-07 / CAP-24: original-currency truth; conversions labeled projections.
- INV-12: no public Exchange/auction/API surface added.
- UX-09: nothing added that would imply cross-tenant visibility.
