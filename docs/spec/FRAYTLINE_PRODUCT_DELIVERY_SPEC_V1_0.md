# FRAYTLINE Product Delivery Specification

**Version:** 1.0  
**Date:** 31 July 2026  
**Baseline:** M0.5 declaration + Day One v0.4.2 and controlling amendments  
**Build status:** Authorized; first product integration branch remains gated by E0 controls

This is the canonical editable handoff for product, design, engineering, security, operations, and launch. It consolidates the supplied source set into stable requirements, acceptance criteria, delivery gates, source traceability, and explicit open decisions.

Missing controlling authorities are named as closure dependencies. Their details are not invented.

---

<!-- PART 1: 00_READ_ME_FIRST.md -->

# FRAYTLINE Team Handoff Pack v1.0

**Status:** Canonical implementation handoff  
**As of:** 31 July 2026  
**Product owner:** Farai  
**Build state:** M0.5 build start authorized; repository/tooling prerequisites below still control the first implementation branch.

## 1. Purpose

This pack replaces chat threads, merge debates, superseded drafts, and scattered amendments as the day-to-day handoff for product, design, engineering, QA, security, operations, and the public-site team.

The pack does four things:

1. states the product and release boundary;
2. converts decisions into testable requirements;
3. defines the shared architecture and non-negotiable safeguards; and
4. gives the delivery team an ordered backlog and release gates.

It does **not** replace the signed source contracts. If a requirement is disputed, use the authority ladder in `06_DECISIONS_SOURCES_AND_OPEN_ITEMS.md`.

## 2. Pack contents

| File | Primary reader | What it answers |
|---|---|---|
| `00_READ_ME_FIRST.md` | Everyone | Which documents control and how to use the pack |
| `01_PRODUCT_CHARTER_AND_SCOPE.md` | Product, leadership, design, engineering | What Fraytline is, who it serves, what Day One and the pilot must deliver |
| `02_FUNCTIONAL_REQUIREMENTS.md` | Product, engineering, QA | What capabilities must be implemented and how each is accepted |
| `03_ARCHITECTURE_DATA_SECURITY_AI.md` | Architecture, backend, platform, security, data | How the system must be built and which invariants may not be broken |
| `04_EXPERIENCE_AND_WORKFLOWS.md` | Product design, frontend, mobile/PWA, QA | Which workflows and surfaces users need, including offline and low-bandwidth behavior |
| `05_DELIVERY_PLAN_AND_DEFINITION_OF_DONE.md` | Delivery lead, engineering, QA, reviewers | Epic order, milestones, branch/review controls, testing, and release gates |
| `06_DECISIONS_SOURCES_AND_OPEN_ITEMS.md` | Product owner, architecture, governance | Locked decisions, source disposition, missing authorities, blockers, and change control |
| `07_PUBLIC_MARKETING_SITE_BRIEF.md` | Marketing-site product, design, web engineering | The separate public-site scope and acceptance criteria |

## 3. How the team must use this pack

- Every issue, story, design artifact, pull request, test, and release note must reference at least one stable requirement ID from this pack.
- A requirement may be clarified without changing its outcome. Changing scope, authority, visibility, money movement, evidence, identity, tenancy, or action risk requires a recorded product decision.
- UI, API, webhook, agent, and MCP work must use the same canonical object/action/event contract. An interface may not create its own business rules.
- Teams must not recover requirements from chat history when this pack already addresses the topic.
- Advisory merge opinions and superseded proposals are context only. They are not implementation instructions.

## 4. Current implementation start conditions

M0.5 authorized the application build. Before the first production implementation branch is cut, the delivery owner must close or formally waive these operational prerequisites:

- repository branch protection or an approved manual equivalent;
- corrected CI skeleton: install, lint, type-check, test, build, security/secret checks;
- confirmed production Cloudflare account/project owner;
- merged tooling/secrets setup;
- named human reviewers for architecture, security, trust/tenancy, and user-facing changes; and
- a recoverable deployment and rollback path.

No release may bypass the hard invariants in section 5.

## 5. Hard invariants

| ID | Invariant |
|---|---|
| INV-01 | Fraytline never initiates, authorizes, signs, routes, holds, transfers, schedules, releases, or custodies customer funds. |
| INV-02 | A tenant, party, principal, participant, relationship, authorization grant, payer, and legal entity are separate concepts. No one becomes another by implication. |
| INV-03 | A relationship or participation never grants access. Every read and action is authorized by object, field, action, purpose, time, and policy. |
| INV-04 | Shared freight uses one logical operational identity with participant-specific projections. Private rates, margins, notes, relationships, documents, locations, and scores remain tenant-private unless deliberately granted. |
| INV-05 | Models propose; authorized people or deterministic policy decide. Models never write directly to canonical state or widen authority. |
| INV-06 | All launch-critical workflows operate on a No-Model Day. Ordinary screens and exact current-state queries make zero model calls. |
| INV-07 | Original-currency truth is preserved on every money-bearing record. Converted amounts are labeled projections with source, time, and availability status. Usage-count events contain no money fields. |
| INV-08 | Platform usage is recorded from an authenticated accepted award and is not coupled to ePOD, counterparty invoice, dispute, settlement, map, or payment state. |
| INV-09 | Telematics is limited to assigned movements and disclosed operational/safety purposes. No pilot capture/leakage metric is permitted. |
| INV-10 | Every material mutation is authorized, attributable, idempotent, revision-aware, receipted, auditable, and recoverable or compensatable. |
| INV-11 | A provider outage, map outage, messaging outage, or model outage cannot corrupt canonical state. Required workflows have an explicit lower-cost/human fallback. |
| INV-12 | Public Exchange/open auctions, public API/MCP keys, arbitrary plugins, cross-tenant benchmarks, and autonomous high-consequence actions remain gated and are not Phase A deliverables. |

## 6. Definition of “canonical” in this pack

- **Canonical requirement:** approved behavior the team must implement and test.
- **Derived requirement:** a precise implementation statement synthesized from controlling sources; it must not exceed those sources.
- **Open item:** a decision, provider choice, field-validated rule, price, or missing contract that the team must not guess.
- **Deferred item:** deliberately outside the current release. It is not a hidden backlog promise.

## 7. Change-control rule

Any proposed change must include:

1. requirement IDs affected;
2. user and tenant archetypes affected;
3. data/visibility impact;
4. action-risk and approval impact;
5. offline/provider-failure behavior;
6. migration, correction, and rollback behavior;
7. updated acceptance tests; and
8. product-owner disposition: approve, reject, defer, or request evidence.

If those eight items are absent, the change is not ready for implementation.

---

<!-- PART 2: 01_PRODUCT_CHARTER_AND_SCOPE.md -->

# FRAYTLINE Product Charter and Release Scope

**Document owner:** Product  
**Version:** 1.0  
**Applies to:** Day One product, Phase A delivery, M5 real-load pilot, and M9 launch acceptance

## 1. Product definition

### P-01 — One-sentence definition

Fraytline is the operational memory and intelligence layer for road freight: a multi-tenant freight operating system that coordinates private relationships, shared execution, evidence, documents, commercial follow-through, and explainable decisions without taking custody of freight payments.

### P-02 — North star

Fraytline must reduce the cognitive load of running freight operations while preserving institutional memory, strengthening and protecting customer relationships, keeping privacy as the default, making intelligence explainable, and allowing autonomy to be earned progressively.

Every proposed feature must pass four tests:

1. Does it reduce operational cognitive load?
2. Does it protect relationships and privacy?
3. Can the user understand why the system reached the result?
4. Does it keep autonomy proportional to evidence and risk?

### P-03 — Product identity

- Company, product, platform, public brand, and pilot name: **Fraytline**.
- Fraytline is a freight operating system, not a tender-only application or public load board.
- Tendering is one optional entry path into a shared freight work graph.
- The Exchange is the **Relationship Exchange** inside Fraytline, not a separate marketplace brand.
- The carrier passport, broker workspace, driver experience, public website, and API are surfaces of the same product family, not independent products or data models.

## 2. Product promise

### P-04 — Day One release contract

No contracted launch-tenant archetype may be blocked from completing its end-to-end freight job in Fraytline. Each launch workflow must have:

- operational and commercial completion;
- evidence, correction, exception, and dispute paths;
- explicit authorization and audit;
- low-bandwidth and provider-failure fallbacks;
- data export and offboarding; and
- deterministic or human operation when model services are unavailable.

“Complete” does not mean every future freight feature. It means the contracted launch workflows can be entered, performed, corrected, disputed, audited, and exited safely.

### P-05 — The magical experience

Fraytline should feel as if it understands the operation because it uses the work graph, current facts, policies, history, deadlines, evidence, and user permissions to surface what matters next. The experience must not require an LLM call to feel intelligent.

The system should:

- know what happened and what changed;
- distinguish fact, report, inference, dispute, and confirmation;
- explain what needs attention and why;
- suggest the least costly trustworthy next action;
- ask for missing evidence rather than invent it;
- preserve decisions and corrections; and
- remain quiet when no intervention is needed.

## 3. Launch users and boundaries

### P-06 — Tenant archetypes

| Archetype | Day One relationship to Fraytline | Typical primary jobs |
|---|---|---|
| Shipper / cargo owner | Tenant workspace + party; payer only under a service plan | Order, source, award, observe execution, manage evidence, invoice/dispute |
| Broker / forwarder / 3PL | Tenant workspace + party; payer only under a service plan | Manage customer-scoped work and carrier book on the shared core |
| Carrier / fleet / owner-operator | Tenant workspace + party; payer only under a service plan | Capacity, dispatch, drivers/assets, execution, documents, invoice follow-through |
| Warehouse / depot / facility | Tenant workspace + party, or facility participation | Appointments, handoffs, custody, milestones, evidence |
| Customs broker / clearing agent | Tenant or governed non-tenant participant | Corridor requirements, documents, border events, compliance review |
| Consignee / receiver | Party + non-tenant participation; tenant only if separately contracted | Arrival, receipt, exception, POD participation, authorized visibility |
| Finance/payment partner | External licensed integration + governed party | Consented evidence/status queries and external-payment observations |
| Fraytline operations | Internal ops tenant plus separately privileged service/control principals | Support, verification, policy, reference data, incidents, reconciliation |

### P-07 — Non-tenant participants

Drivers, subcontractors, inspectors, consignee contacts, and similar participants do not become tenants, payers, or customers merely by participating. They receive only the task and fields needed for their current participation.

### P-08 — First-user and pilot shape

The pilot is shipper-led and includes a broker. It must prove:

- Ring 1 shipper private network;
- Ring 2 broker-delegated operation on the same core;
- invited/passported carriers;
- low-bandwidth driver participation;
- one real corridor load through invoice-package readiness; and
- private operation before any public Exchange liquidity.

## 4. Network model

### P-09 — Three-ring verified freight network

| Ring | Purpose | Current release rule |
|---|---|---|
| Ring 1 — Shipper private network | Existing approved carriers, direct awards, private tenders, execution, ePOD, invoice readiness | Required in pilot |
| Ring 2 — Broker-delegated network | Broker-managed carrier/customer workflows as a white-label projection on the same core | Required in pilot; no second data model |
| Ring 3 — Fraytline discovery network | Governed cross-tenant discovery after explicit opt-in and trust/liquidity gates | Gated; no public auction or base-case revenue dependency |

### P-10 — Relationship Exchange rule

The system may recommend an audience; policy or an authorized human selects it. Rejection, timeout, or low response never widens the audience automatically. Every expansion or contraction is a new, versioned decision with purpose, fields, actions, effective period, expiry, policy version, and reason.

The default sourcing order is the narrowest eligible relationship scope that can satisfy service, cost, risk, compliance, and customer policy.

## 5. Release layers

### P-11 — M5 first-real-load pilot

The M5 pilot is a vertical slice, not the full launch. It must prove one real corridor movement through:

1. tenant/identity foundation;
2. party and carrier eligibility;
3. order or service request;
4. direct/private award and accepted-award usage record;
5. booking, assignment, plan, and dispatch;
6. low-bandwidth execution updates;
7. ePOD/evidence capture and current invoice-readiness assessment;
8. deterministic invoice-package draft/approval path;
9. auditable correction and exception behavior; and
10. successful completion with WhatsApp unavailable using SMS, email, or phone plus `HumanAssistedIntake`.

M5 is private pilot acceptance. It is not public go-live.

### P-12 — Phase A completion

Phase A is complete only when all activated capabilities pass, including:

- `RateAgreement`, `DocumentVersion`, `Invoice`, and `Dispute`;
- `GenerateInvoicePackage`, `OpenDispute`, `ResolveDispute`, `AddTrustedPartner`, and `GrantContactAccess`;
- operational map plus synchronized low-bandwidth list;
- carrier passport and identity-resolution workbench boundaries;
- messaging fallback chain;
- usage ledger and original-currency truth;
- private API/webhook/non-public MCP conformance proof; and
- provider outage, No-Model Day, tenant export, and offboarding tests.

### P-13 — Day One launch acceptance

Day One is accepted at M9 only when every contracted launch archetype can complete its full workflow, the security/operations gates pass, and product-owner go-live authorization is prepared. Public launch requires a separate M10 authorization.

## 6. Required end-to-end capability domains

| ID | Domain | Required product outcome |
|---|---|---|
| CAP-01 | Tenant administration | Provision, configure, audit, export, retain, and offboard isolated workspaces |
| CAP-02 | Identity and trust | Register parties, verify claims, bind channels, issue/revoke passport projections |
| CAP-03 | Master data | Manage parties, places, corridors, commodities, equipment, vehicles, drivers, templates, and reference versions |
| CAP-04 | Relationships and access | Protect private networks and make every disclosure/grant deliberate and revocable |
| CAP-05 | Agreements and rates | Version terms, rates, currencies, charges, tax inputs, and approval authority |
| CAP-06 | Demand and sourcing | Accept direct/repeat demand and private sourcing/tender workflows |
| CAP-07 | Award, booking, and work graph | Connect award to shipment/movement execution without a universal status chain |
| CAP-08 | Capacity and dispatch | Validate and assign drivers, vehicles, equipment, plans, substitutions, and dispatch |
| CAP-09 | Field execution | Capture attributable milestones offline and through governed channel fallbacks |
| CAP-10 | Documents and evidence | Version, hash, assess, correct, supersede, and export freight evidence/documents |
| CAP-11 | Invoice and disputes | Produce seller-approved invoice packages and bilateral dispute/correction paths |
| CAP-12 | Platform commercial ledger | Record count-only usage, credits, service periods, subscriptions, seats, and charges |
| CAP-13 | Partner finance | Disclose consented evidence and observe/reconcile external payment facts only |
| CAP-14 | Visibility and control tower | Show authorized, source/freshness-qualified operational state on map and list |
| CAP-15 | Compliance and corridors | Apply versioned, explainable pilot-lane eligibility and obligation rules |
| CAP-16 | Institutional memory | Preserve events, decisions, outcomes, corrections, policies, and lineage |
| CAP-17 | Intelligence | Route queries/rules/cache/models/humans by trust and expected total cost |
| CAP-18 | Interoperability | Provide versioned API, outbox/webhooks, selected connectors, import/export, and non-public MCP |
| CAP-19 | Operations and data exit | Observe, diagnose, reconcile, support, recover, export, and offboard |
| CAP-20 | Identity resolution | Propose and human-review matches, merges, splits, reversals, aliases, and appeals |
| CAP-21 | Payment observation | Record, verify, dispute, and reconcile external payment observations without funds actions |
| CAP-22 | Messaging fallback | Preserve the freight loop across WhatsApp, SMS, email, phone, and manual intake |
| CAP-23 | Model/provider/protocol portability | Replace models, providers, runtimes, and protocols without changing freight meaning or authority |
| CAP-24 | Original-currency truth | Preserve original money facts and label every conversion projection |

Detailed requirements and acceptance criteria are in `02_FUNCTIONAL_REQUIREMENTS.md`.

## 7. Commercial model

### P-14 — Pilot revenue model

The pilot base case is:

1. shipper SaaS;
2. broker named-user seats;
3. active-movement volume bands; and
4. Ring 3 GMV/take-rate only as gated future upside.

Carrier passport participation is free to carriers in Phase A. Shippers and brokers fund the verified network.

### P-15 — Usage-count contract

- One authenticated accepted award records one idempotent `finance.MovementBandUsageRecorded` against exactly one payer legal entity and one `BandAccount`.
- A broker acting as delegated operator uses the shipper’s band. A broker acting as paying principal uses its own band.
- Named-user seats do not create movement allowance.
- A claim-caused dispatch denial under the award-bound policy can create an automatic, idempotent full credit linked to the original usage record and service period.
- ePOD, evidence, invoice, dispute, map, payment, and settlement never trigger or determine platform usage.
- Capture/leakage measurement is out of the pilot.

### P-16 — Pricing status

Package prices, included movement counts, overage rates, and partner referral economics remain quote-test inputs until willingness-to-pay and Cost A1 evidence is approved. No team may present draft figures as public list prices.

## 8. Explicit non-goals

The current release does not include:

- Fraytline payment initiation, wallet, escrow, lending, guarantee, float, collections, or funds custody;
- public open auction, anonymous matching, public rate benchmark, or universal marketplace;
- full general ledger, AP/AR suite, tax filing, arbitration, or collections;
- predictive border, POD, dispute, carrier-ranking, or ETA models without named evidence gates;
- autonomous award, audience widening, legal filing, payment action, or other high-consequence action;
- public API keys, public MCP product, developer marketplace, arbitrary plugins, or customer executable code;
- global carrier/shipper reputation scores or blacklists;
- general regulatory truth beyond verified pilot-lane packs;
- guaranteed continuous GPS or mandatory hardware/native application for every carrier;
- sea, air, or rail execution beyond the road-freight core; or
- a tenant-specific fork, broker-specific data model, or separate “Africa edition.”

## 9. Product success measures

### P-17 — Pilot measures

Product and operations must measure only attributable in-platform activity:

- time to onboard and reach claim-specific carrier eligibility;
- time from order/request to eligible accepted award;
- time from accepted award to dispatch;
- milestone/evidence completion and correction rates;
- time from POD receipt to current invoice readiness and approved package;
- exception detection, acknowledgement, and resolution time;
- first audience scope that produced an accepted award;
- fallback-channel success and human-assistance volume;
- No-Model Day completion rate;
- provider-outage recovery result; and
- per-tenant/provider/route Cost A1 consumption.

No metric may estimate a carrier’s unrelated work from telematics or create a pilot capture/leakage score.

### P-18 — Release success

A release is successful only when it produces trusted operational outcomes, not merely shipped screens. Each milestone must have test evidence, named approval, operational runbooks, and a rollback or compensation path.

## 10. Product principles for design and implementation

1. **Relationship first.** Preserve the customer’s existing network before offering governed expansion.
2. **Shared truth, private perspective.** Coordinate the same freight identity without merging commercial views.
3. **Deterministic first.** Use exact queries, rules, templates, caches, and ordinary computation before a model.
4. **Evidence over fluency.** Every claim and recommendation preserves source, truth, freshness, and uncertainty.
5. **Progressive autonomy.** Propose before prepare; prepare before execute; keep high-consequence work human-controlled.
6. **Offline is normal.** Low bandwidth, cheap phones, delayed sync, and channel outages are normal operating conditions.
7. **Provider-neutral infrastructure.** Vendors are replaceable adapters; the freight contract remains stable.
8. **Correct, do not erase.** Append corrections, supersession, disputes, reversals, and appeals.
9. **One core, many projections.** Shipper, broker, carrier, field, partner, and internal ops views use the same governed core.
10. **Every movement makes the business smarter.** Preserve attributable history so future work requires less re-entry and fewer avoidable decisions.

---

<!-- PART 3: 02_FUNCTIONAL_REQUIREMENTS.md -->

# FRAYTLINE Functional Requirements

**Document owner:** Product + Engineering + QA  
**Version:** 1.0  
**Requirement key:** `CAP-01` through `CAP-24`

## 1. Use of this document

Each capability below defines the minimum product outcome and release acceptance. A team may split a capability into stories, but it may not satisfy the capability with disconnected screens or a happy-path demo.

Every implementation story must include:

- applicable tenant and participant roles;
- canonical objects/actions/events;
- authorization and field visibility;
- ordinary, empty, stale, disputed, denied, offline, and provider-failure states;
- correction/compensation and audit;
- API/event impact where applicable; and
- automated and human acceptance evidence.

Detailed ePOD, passport, channel-binding, tenancy, provider/currency, and locked trust-test files were referenced by the source baseline but were not included in the supplied set. Requirements below preserve the controlling behavior available in the baseline; the delivery owner must reconcile those missing contracts before closing the affected capability.

---

## CAP-01 — Tenant administration

**Outcome:** Each customer receives an isolated, configurable, auditable workspace that can be safely exported and offboarded.

**Must deliver**

- Provision `TenantAccount` and bind the correct `Party`/`LegalEntity` without conflating them.
- Authenticate a `Principal`; assign one or more effective `TenantAssignment` contexts.
- Configure roles, object/field/action policy, feature packs, retention, residency, subscription/seat entitlement, and payer-specific `BandAccount` separately.
- Provide tenant admin, role/permission, audit, retention, export, and offboarding surfaces.
- Keep internal Fraytline ops tenant membership separate from cross-tenant support authority.
- Require separately privileged, purpose/time-bound and audited service/control principals for cross-tenant support or break-glass work.
- Export tenant-owned objects, events, evidence, private overlays, local IDs, and authorized canonical mappings in open formats.

**Acceptance**

1. A user assigned to Tenant A cannot discover Tenant B objects through UI, API, search, cache, export, error, or identifier probing.
2. Switching tenant context changes the effective authorization; a client-supplied tenant ID cannot select a more permissive context.
3. Offboarding exports authorized data, honors retention/legal hold, revokes future access, and does not disclose another tenant’s overlays or claims.
4. Support access records principal, purpose, object/field scope, reason, time, approval, and receipt.
5. Replaying a provisioning request does not create a duplicate tenant or party.

---

## CAP-02 — Identity, passport, and trust

**Outcome:** Users can establish attributable identity and claim-specific eligibility without turning a passport into a universal badge or access grant.

**Must deliver**

- Register `Party`, `LegalEntity`, `Person`, `PartyRole`, claims, verification state, and tenant-private representations separately.
- Provide bounded carrier interest registration with minimal identity/contact, lanes/service, capacity summary, and consent; collect compliance documents only after demand-led promotion.
- Support claim submission, verification, provisional attestation, expiry, suspension, revocation, correction, appeal, and audit.
- Bind channel addresses to an identified `Person` with assurance, effective time, re-binding/recovery, and audit.
- Determine award/dispatch eligibility from the specific carrier, load, lane, jurisdiction, equipment, and current claim/policy versions.
- Provide passport center, verification queue, claim status/expiry alerts, and a human review path.
- Keep passport claims and identity evidence field/purpose-scoped and minimized.

**Acceptance**

1. A carrier can create an `unverified_interest` profile without uploading compliance documents or appearing verified/awardable.
2. A claim-specific eligibility check explains each satisfied, missing, expired, disputed, or blocked requirement and its policy version.
3. Provisional shipper attestation is visibly provisional, identifies the attestor and claim, expires automatically, and cannot silently become Fraytline-verified.
4. Expiry/revocation changes current eligibility without deleting the original claim/evidence history.
5. A channel binding does not create a tenant assignment, party role, freight participation, access grant, or confirmed freight fact.
6. A party can appeal or correct a claim without exposing another tenant’s private evidence.

**Closure dependency:** reconcile the referenced Passport Verification Spec and Channel Identity Binding Contract before declaring this capability complete.

---

## CAP-03 — Master data and corridor reference

**Outcome:** Tenants manage stable freight reference data without creating silent duplicates or country-specific product forks.

**Must deliver**

- Maintain parties, legal entities, places/facilities, corridors/lanes, commodities, equipment, vehicles, drivers, jurisdictions, document templates, currencies, and reference-data versions.
- Preserve tenant-private labels, aliases, contact details, asset costs, and notes as overlays.
- Support validated CSV/XLSX import, export, row-level error reporting, dry run, idempotency, and correction.
- Treat external IDs as typed, source/tenant-namespaced `ExternalReference` values.
- Route possible duplicates into identity-resolution proposals; imports may not silently merge.
- Preserve effective-dated vehicle registration/plate and driver-license claims.
- Version reference data and policy/template packs; accepted history retains the version used at the time.

**Acceptance**

1. Identical local IDs from two tenants do not collide.
2. Re-importing the same source record is idempotent; changed source data produces a versioned update or proposal.
3. Similar companies, people, vehicles, or freight references create candidates, not automatic joins.
4. A plate change preserves vehicle lineage without transferring owner, driver, telematics, or cost overlays.
5. Invalid rows do not partially corrupt the batch; users can correct and replay them.

---

## CAP-04 — Relationships, networks, and access

**Outcome:** Tenants protect existing business relationships and expand opportunity visibility only through explicit, explainable decisions.

**Must deliver**

- Create typed, effective-dated `BusinessRelationship`, `Network`, and `Participation` records without treating them as authorization.
- Add trusted partners only after the owning party’s approval.
- Create `AudienceScope` and `ContactAccessGrant` records with owner, recipient/cohort, object, disclosed fields, actions, purpose, effective time, expiry, onward-sharing rule, policy version, and reason.
- Provide network directory, named cohort management, invitation, grant, revocation, and audit surfaces.
- Let authorized users select Ring 1, Ring 2, or gated Ring 3 audience scopes; never widen automatically after timeout/rejection.
- Keep carrier/customer books, private notes, rates, bids, and unrelated performance invisible.

**Acceptance**

1. Adding a trusted partner alone reveals zero contacts, opportunities, freight objects, rates, bids, or documents.
2. Granting one contact field for one opportunity does not grant other fields, freight actions, network membership, or permanent graph access.
3. A preferred carrier cannot enumerate other invitees, bids, customers, or the tenant’s relationship graph.
4. Revocation blocks future reads/actions at the next request while preserving required audit history.
5. Scope expansion requires a new authorized decision with reason and expiry.

---

## CAP-05 — Agreements, rates, and charges

**Outcome:** Freight work and invoice packages use approved, versioned commercial terms in original currency.

**Must deliver**

- Create `Agreement`, `RateAgreement`, `AgreementVersion`, charge components, tax/withholding inputs, rounding policy, currency, scope, effective dates, and approval authority.
- Allow an agreement/rate to pre-exist a tender and support direct/repeat awards.
- Link each award/invoice calculation to the exact approved agreement/rate version.
- Support pilot-lane base rates and named accessorials without claiming a universal tariff or tax engine.
- Record all money-bearing fields using the CAP-24 original-money contract.
- Provide draft, approval, supersession, comparison, import/export, and audit surfaces.

**Acceptance**

1. An invoice package cannot reach `ready_for_approval` without a complete, approved rate version and required charge/tax inputs.
2. Updating a rate creates a new version; an accepted award retains the version bound at acceptance.
3. Private buy rate, sell rate, margin, and approval notes do not leak to unauthorized counterparties.
4. Direct award works under an existing agreement without creating a duplicate tender or contract.
5. API and export preserve the full original-money and conversion-projection field sets.

---

## CAP-06 — Demand and sourcing

**Outcome:** Shippers and brokers can enter demand directly, repeat prior work, or run private sourcing without forcing every load through a tender.

**Must deliver**

- Create `TransportOrder`/`ServiceRequest` from UI, assisted intake, spreadsheet import, or private API.
- Support direct award, repeat order, private tender/sourcing case, named invitation, bid/offer, decision, and award acceptance.
- Keep `SourcingCase` optional and retain “Tender” as a user-facing workspace/projection.
- Use explicit `AudienceScope` for every invitation set.
- Record bid/offer provenance, revisions, expiry, withdrawal, and confidentiality.
- Require a named award approver for execution-class award actions.
- Append a new decision for supersession/correction; never rewrite the original award decision.

**Acceptance**

1. A repeat order can proceed without a tender.
2. A private tender under a pre-existing agreement does not create duplicate commercial terms.
3. Each carrier sees only its invitation, disclosed fields, its own bid, and authorized outcome.
4. Rejection, expiry, or no response never widens the audience automatically.
5. An accepted award produces one immutable decision and exactly one idempotent CAP-12 usage record for the bound payer/band account.

---

## CAP-07 — Award, booking, and freight work graph

**Outcome:** One governed freight graph connects demand and award to real execution while preserving independent object lifecycles.

**Must deliver**

- Use the canonical sequence: agreement/policy context → order/service request → optional sourcing case → award → booking/assignment → shipment → movement → leg → stop/handoff.
- Treat `Trip` as a role-appropriate projection, never the owner of canonical writes.
- Support one order to many shipments/movements and, where valid, one movement serving allocations from more than one shipment.
- Record custody, responsibility, participation, planned windows, and handoffs as typed/effective relationships.
- Keep delivery, evidence, invoice readiness, invoice issuance, payment observation, dispute, and usage as separate states.
- Provide shipment/movement room with lineage, plan, assignments, stops, handoffs, participants, documents, exceptions, and timeline.

**Acceptance**

1. One order can split into several shipments/movements without copied or contradictory universal status.
2. Each aggregate owns its state transition; cross-object progression occurs by typed action/event.
3. A `Trip` edit resolves to the canonical assignment/leg/stop action rather than writing a second record.
4. Participants share the same logical movement reference but receive different authorized fields.
5. Correction creates a new plan/version/event and retains the prior history.

---

## CAP-08 — Capacity, planning, and dispatch

**Outcome:** Dispatchers assign eligible resources, understand constraints, and correct plans without hiding overrides.

**Must deliver**

- Maintain capacity/availability projections for vehicle, trailer/equipment, and driver.
- Validate assignment and dispatch against asset/driver status, passport claims, equipment/cargo fit, corridor/cabotage rules, current plan, and policy snapshot.
- Support substitution, revalidation, cancellation, reschedule, and human override with reason where policy permits.
- Record `Assignment`, `Plan`, leg/stop allocation, dispatch decision, exception, and version.
- Provide dispatch board, capacity calendar/list, eligibility details, and exception queue.
- Support phone/channel confirmation and human updates when connectivity is poor.

**Acceptance**

1. Dispatch explains allowed, allowed-with-obligations, review-required, or denied results and identifies missing/blocking facts.
2. Substitution re-runs all affected eligibility checks.
3. A non-waivable rule cannot be overridden; a permitted override is actor-bound, reasoned, time-limited, and audited.
4. A claim that passed at award but becomes ineligible at dispatch triggers the CAP-12 credit path only when the bound credit rule applies.
5. Rescheduling preserves plan history and updates authorized participant projections.

---

## CAP-09 — Field execution and milestones

**Outcome:** Drivers and field participants can report execution on cheap devices and unreliable networks without creating untraceable side channels.

**Must deliver**

- Lightweight offline-first PWA for assigned tasks, milestone capture, POD/evidence, and queued sync.
- Typed `ReportedEvent` intake with sender/channel binding, subject disambiguation, occurrence/delivery/receipt times, source, truth state, and idempotency.
- `HumanAssistedIntake` for phone/manual recording and unbound/ambiguous channel quarantine.
- Outbound prompts through governed messaging adapters; native inbound state changes remain separately gated per channel.
- Explicit local/sending/received/needs-review/failed states and retry without duplication.
- Minimal data payloads and no mandatory native-app or hardware requirement for the walking slice.

**Acceptance**

1. A driver completes required milestone and evidence tasks after working offline and synchronizing later.
2. Duplicate/retried field submissions create one canonical result and attributable receipts.
3. A message creates a `reported` assertion; delivery/read receipt alone does not complete the freight task or confirm truth.
4. Unbound or ambiguous input is quarantined and cannot change confirmed state.
5. The field loop completes using phone/manual capture if every electronic channel is unavailable.

---

## CAP-10 — Documents, evidence, ePOD, and readiness

**Outcome:** Fraytline preserves immutable freight evidence, assesses current sufficiency, and produces portable document packages without rewriting history.

**Must deliver**

- Common immutable `DocumentVersion` envelope with document/type, subjects, issuer/source, hash, storage/media, times, provenance, template/policy version, truth/assurance, classification, purpose, recipients, retention/legal hold, and supersession.
- Versioned template registry for rate confirmation, dispatch/load sheet, ePOD/evidence package, counterparty invoice package, and dispute/credit/correction support.
- Evidence requirements, capture, custody/server receipt, assessment, correction, supersession, and dispute linkage.
- Distinguish delivered, historically evidenced, currently evidenced, current invoice-ready, invoice issued, payment observed, and platform usage.
- Generate printable/downloadable PDF plus structured manifest/export where useful.
- Mark unverified customs/statutory drafts as drafts; never present them as authority-issued or legal conclusions.

**Acceptance**

1. A captured file receives immutable content hash, capture provenance, appended server receipt/custody event, and authorized retention/classification.
2. A correction creates a new version linked to the prior version; the original remains auditable.
3. Current readiness re-evaluates changed requirements, expiry, disputes, and supersession rather than relying on historical acceptance.
4. A document package manifest identifies every exact included version.
5. Evidence and detailed source documents are not exposed when a permitted conclusion/reference is sufficient.
6. CAP-12 usage remains unchanged by evidence/ePOD outcome.

**Closure dependency:** reconcile the referenced ePOD Capture Spec and trust acceptance scripts before declaring this capability complete.

---

## CAP-11 — Counterparty invoice and disputes

**Outcome:** Sellers can create approved freight invoice packages and resolve bilateral disputes without Fraytline becoming AR, a payment provider, or an adjudicator.

**Must deliver**

- `Invoice` and `InvoiceDraft` between named seller/buyer legal entities, distinct from Fraytline subscription/usage charges.
- States including draft, ready for approval, issued, partially paid, paid, disputed, credited, and cancelled; payment states derive from attributed observations.
- `GenerateInvoicePackage` from authorized rate version, charge inputs, order/award/movement references, current readiness, and supporting document versions.
- Named seller approval before `IssueInvoice`.
- `Dispute` with subject, parties, category, contested original amount/currency, assertions/evidence, owner/due date, state, resolution, correction/reissue, reopen/appeal, and authorization.
- Open, respond, resolve, credit/correct/reissue, reopen, and audit without editing the original assertion/document.

**Acceptance**

1. A preview may show missing items; `ready_for_approval` cannot be reached until current requirements are satisfied.
2. Issuing and resolving require named human/policy approval and are never unguarded API/MCP writes.
3. A dispute can hold the affected commercial projection without changing operational/ePOD history or platform usage.
4. Resolution produces append-only credit/correction/reissue records and supports reopen/appeal.
5. All disputed money remains in original currency; a conversion dispute is explicitly a projection dispute.

---

## CAP-12 — Platform usage ledger and subscription

**Outcome:** Fraytline bills its own service predictably without coupling revenue to freight truth or counterparty money.

**Must deliver**

- Payer-private `BandAccount`, service plan/version, included movement band, named-user seats, service period, credit rules, materialized platform charges, and reconciliation.
- Record `finance.MovementBandUsageRecorded` exactly once at authenticated accepted award.
- Required usage fields: usage record, award, movement, payer legal entity, band account, effective/recorded times, service period, price-plan version, source event, and idempotency.
- Record `finance.MovementBandUsageCredited` as append-only, idempotent link to original usage/service period when an approved credit rule applies.
- Apply overage per band account; do not pool across customers. Seats never create movement capacity.
- Keep usage events count-only: no freight value, counterparty amount, or currency.
- Materialized subscription/seat/band charges are money-bearing and follow CAP-24.

**Acceptance**

1. One accepted award creates one usage record regardless of participants, overlays, APIs, or retries.
2. Drafts and pre-accept cancellation do not count.
3. The ledger produces the same result when replayed from accepted-award and credit events.
4. ePOD, documents, invoice, dispute, map, payment, and settlement changes cannot create, remove, or alter usage.
5. A qualifying claim-caused dispatch denial creates one full automatic credit; duplicate denial/retry cannot double-credit.
6. One usage record is bound immutably to one payer legal entity, one band account, one price plan, and one service period.

---

## CAP-13 — Partner finance boundary

**Outcome:** Customers may share authorized evidence with licensed partners and observe outcomes without Fraytline controlling financial execution.

**Must deliver**

- Approved partner connector with partner identity, owner, license/authority context, tenant scope, purpose, credential, endpoint allowlist, classification, rate/cost budget, revocation, and audit.
- Explicit `ConsentGrant` before disclosure of evidence or commercial facts.
- Partner-controlled handoff that clearly identifies the partner, its terms, privacy notice, authorization, fees, and execution responsibility.
- `FinancePartnerObservation`, partner decision, settlement/payment observation, and reconciliation report after external activity.
- Restrict Fraytline connector requests to consented disclosure, status query, verification, and human-approved reconciliation proposal.
- Never prefill, sign, submit, or relay an executable payment instruction.

**Acceptance**

1. The partner can receive a permitted evidence reference without reading canonical evidence tables directly.
2. The handoff makes the boundary between Fraytline and partner service unmistakable.
3. Revoking consent/connector stops future disclosure and queries without deleting prior authorized observations.
4. Partner responses enter as attributed external observations and cannot overwrite freight truth.
5. Security tests prove no funds action exists in UI, API, agent, MCP, webhook, or connector surfaces.

---

## CAP-14 — Visibility, map, and control tower

**Outcome:** Authorized users see trustworthy operational state and attention items without mistaking planned, stale, or reported information for live truth.

**Must deliver**

- Desktop operational map and synchronized low-bandwidth list/table using the same authorized projection.
- Markers/load rows showing last position, source, observed/received times, accuracy/assurance, freshness, truth state, assignment, next stop, planned route, ETA basis, milestone, and exception.
- Visually distinct current telematics fix, recent PWA/GPS observation, reported milestone, stale location, unavailable location, and planned position.
- Filters/search for customer, carrier, broker, corridor, movement/load, vehicle, status, freshness, exception, and evidence/readiness.
- Authorized detail panel for participants, plan/actual, next stop, exceptions, eligibility, documents/ePOD, readiness, and permitted contact/actions.
- Selectable operational overlays for route/stops/borders/handoffs, deviation/dwell/overdue, eligibility conclusions, and evidence/readiness.
- Map/list/alerts work with zero model calls and degrade to list when tiles/provider/connectivity fail.

**Acceptance**

1. Map and list display the same canonical state and authorization result.
2. Planned or stale positions cannot be visually confused with a current tracked fix.
3. An unauthorized user cannot infer exact location, driver contact, rates, margins, alternative carriers, detailed evidence, or private risk notes through filters, tiles, caches, exports, errors, or AI answers.
4. Map provider outage preserves list, detail, acknowledgement, and escalation actions.
5. Position access and overlay queries are purpose/time audited.

---

## CAP-15 — Compliance and corridor intelligence

**Outcome:** Dispatch and document preparation use explainable, effective-dated rules for verified pilot lanes without presenting Fraytline as a legal authority.

**Must deliver**

- Versioned jurisdiction/corridor policy packs with source authority, effective period, last verification, confidence/assurance, supersession, and named owner.
- Evaluate legal entity/operator, vehicle/equipment registration, route/leg classification, cargo/service, permits, customs, transload/handoff, and event time as applicable.
- Return `allowed`, `allowed_with_obligations`, `review_required`, or `denied` with exact blocking/required facts, rule source/version, and remediation.
- Embed results in planning/dispatch and expose authorized corridor requirement/check surfaces.
- Human intervention for missing/conflicting authority; reasoned override only where policy is waivable.
- Start with field-verified rules needed for named pilot lanes; do not infer global coverage.

**Acceptance**

1. A cabotage denial names the exact leg, relevant parties/assets, jurisdiction, rule authority/version, effective date, missing/conflicting facts, and remediation.
2. A non-waivable rule cannot be overridden.
3. A permitted override is named, reasoned, time-limited, audited, and does not rewrite past accepted decisions.
4. Model outage does not affect deterministic policy evaluation or explanation facts.
5. Missing verified authority creates review/intervention, never a guessed allow/deny.

---

## CAP-16 — Institutional memory

**Outcome:** Fraytline can reconstruct what happened, what was known, who decided, and how a result was corrected.

**Must deliver**

- Append-only operational events, evidence, decisions, outcomes, exceptions, corrections, supersession, appeals, and policy/preference versions.
- Record occurrence/valid/delivery/receipt/system time semantics explicitly.
- Decision records include actor, tenant, purpose, rationale, inputs/evidence, policy/version, affected objects, and disposition.
- Searchable event/decision timeline and lineage on authorized objects.
- Rebuildable current-state, graph, search, analytics, cache, and AI projections.
- Retention, deletion, legal hold, minimization, and data-exit behavior; “memory” is not an unlimited transcript retention promise.

**Acceptance**

1. The team can reconstruct a selected movement, award, dispatch, evidence, invoice-readiness, dispute, and correction from canonical records and receipts.
2. A correction never deletes the original assertion or changes original timestamps.
3. An authorized user can explain which policy/source versions produced a past decision.
4. Revoked access removes future visibility while preserving the minimum required audit/evidence history.
5. A projection can be deleted and rebuilt without losing canonical truth or authorization meaning.

---

## CAP-17 — Deterministic-first intelligence

**Outcome:** Fraytline supplies useful, explainable intelligence at the lowest expected total cost that still meets the task’s trust contract.

**Must deliver**

- Route in the following default order: authorized query/projection; rule/calculation/parser/template/state machine; permission-scoped cache; statistical/ML; bounded small/local model; larger model; human/abstention.
- Evaluate route capability using authorization, accuracy threshold, source/freshness, latency/availability, validation, explainability, risk/approval, failure containment, residency, and tenant/platform budget.
- Use models only for bounded extraction, classification, summarization, translation, prediction, recommendation, drafting, simulation, or proposal where justified.
- Create `FactProposal` or `ActionProposal` for model-derived material; never silently confirm it.
- Produce `EvidenceReceipt`/`ModelReceipt` for material output with principal, scope, sources, method/model/version, route reason, cost/latency, validation, freshness, policy, and disposition.
- Provide budgets, cohort evaluation, fallback, abstention, and hard kill switches.

**Acceptance**

1. Opening or refreshing ordinary workspaces creates zero model calls.
2. Current movement status comes from an authorized query and deterministic response.
3. A model-extracted fact remains `reported`/proposed until explicit authorized confirmation.
4. A model cannot write canonical state, widen scope, promote truth, or commit a binding action.
5. All launch-critical workflows pass with model routes disabled.
6. A material model result is reproducible to its source/policy/model/route receipt and cost.

---

## CAP-18 — API, events, connectors, and MCP

**Outcome:** Selected clients and agents can use Fraytline safely through versioned adapters without creating another business-logic path.

**Must deliver**

- One governed query/proposal/prepare/action service used by UI, API, webhooks, agents, and MCP.
- Versioned HTTPS API with machine-readable schemas, opaque IDs, pagination/filter/field selection, typed errors, deprecation, idempotency, expected revision, correlation/causation, and budgets.
- Transactional outbox with versioned event envelopes, at-least-once delivery, signed/authenticated subscriptions, filters, retry/backoff, dead-letter, checkpoints/replay, acknowledgement, and observability.
- Non-public MCP adapter mapping resources to authorized reads and tools to governed query/proposal/prepare/action contracts; prompts/tool metadata confer no authority.
- Selected provider connectors with named owner, tenant/purpose scope, egress allowlist, tenant-specific credentials, validation, retention, cost/rate/timeout/retry/circuit breaker/kill switch, and untrusted-input controls.
- Import/export and accounting/CRM/storage adapter boundaries.

**Acceptance**

1. Equivalent UI/API/MCP actions invoke the same policy/precondition/action implementation and emit equivalent events/receipts.
2. No adapter writes directly to database, event store, graph/search, cache, or document storage.
3. Idempotent retry does not duplicate mutation; stale revision returns conflict rather than overwriting.
4. Webhook redelivery does not double-apply; failed delivery enters observable retry/dead-letter handling.
5. Revoking a client/grant denies the next request.
6. A caller cannot discover an unauthorized object’s existence through identifiers or errors.
7. The non-public reference client completes the interoperability proof on a No-Model Day.

---

## CAP-19 — Operations, diagnostics, support, and data exit

**Outcome:** Fraytline can be operated, supported, recovered, and exited without hidden provider or human dependencies.

**Must deliver**

- Health, metrics, logs, traces, alerts, incidents, runbooks, support tickets, reconciliation jobs, diagnostics, and audit.
- Per-provider health, rate limit, cost, timeout, circuit breaker, degraded state, and kill switch.
- Named overnight escalation destination and phone/manual runbooks for launch-critical alerts.
- Backup, restore, migration, rollback, incident response, security response, and disaster-recovery procedures.
- Data-quality checks and reconciliation for outbox, messaging, external observations, usage ledger, and document storage.
- Tenant export/offboarding from CAP-01 plus support-access controls.

**Acceptance**

1. Provider failure produces a visible degraded/stale/unavailable state rather than silent missing data.
2. Recovery does not create duplicate canonical actions/events.
3. On-call staff can follow a tested runbook with named owner, escalation, evidence, and completion receipt.
4. Restore/replay reconciles state, outbox, documents, and usage ledger.
5. Tenant exit passes export completeness, authorization, retention, and revocation tests.

---

## CAP-20 — Identity resolution

**Outcome:** Duplicate or changing identities are resolved through attributable proposals and reversible human decisions, never silent cross-tenant merges.

**Must deliver**

- Separate source record, tenant representation, identity claim, candidate, decision, canonical ID, external reference, and redirect/split lineage.
- Entity-specific resolution for party/legal entity/branch, person/driver role, vehicle/registration, facility/place, shipment/movement, and external references.
- Candidate generation using normalized keys/similarity with reasons, conflicts, missing evidence, model/rule version, tenant/source boundary, proposed disposition, and reviewer class.
- Automatic attachment only for exact idempotent replay of the same source namespace and record ID.
- Human workbench for same/distinct/parent-branch/successor/unresolved, alias/link management, merge, split, reversal, appeal, impact, privacy-safe notifications, and audit.
- Proposal/query-only API/MCP; merge/split/reversal/appeal execution remains named-human workbench action, with cross-tenant execution human-only.

**Acceptance**

1. Similar company names, phone/device sharing, plate similarity, or route/date similarity cannot silently merge.
2. Branch/facility/trading alias is a typed relationship, not legal-entity equality.
3. Cross-tenant candidate review leaks no other-tenant existence, relationship, rate, shipment, note, contact, or private representation.
4. Same-entity decision does not widen grants, participation, contact access, audience, payer, seller, carrier, or principal authority.
5. Merge preserves sources/conflicts/decisions and creates redirects; split/reversal reallocates links through append-only decisions and rebuilds projections.
6. Erroneous merge recovery freezes ambiguous propagation, replays authorized links/projections, and re-verifies affected high-consequence actions.
7. Data exit includes authorized mappings without another tenant’s private representation.

---

## CAP-21 — External payment observation and reconciliation

**Outcome:** Users understand payment status from attributable external facts while Fraytline remains outside funds execution.

**Must deliver**

- `PaymentObservation` with payer/payee legal entities, external provider/reference, linked invoice/obligation/consent, original amount/currency, execution/settlement/observation/receipt times, source, evidence, truth/freshness/assurance, discrepancy, recording principal/purpose, and correction/dispute lineage.
- Trust states: `reported`, `verified`, `mismatched`, `disputed`, and `reconciled`.
- Query, record observation, verify evidence, propose reconciliation match for human approval, dispute/correct, and request escalation.
- Provider/bank feed, uploaded evidence, scheduled file exchange, and human intake as attributed sources.
- Keep external-payment observation separate from operational, invoice-readiness, platform-usage, and freight progression.

**Acceptance**

1. A screenshot/message/expected date cannot fabricate verified settlement.
2. A payment observation cannot dispatch freight, make evidence sufficient, issue an invoice, resolve a dispute, or alter usage.
3. Reconciliation preserves source, original currency, truth state, discrepancy, and correction history.
4. Agents/APIs/MCP may query and propose reconciliation but cannot execute funds actions.
5. No payment credentials, signing keys, card data, wallet seeds, or executable instructions enter storage, logs, prompts, receipts, or domain objects.

---

## CAP-22 — Messaging delivery and fallback

**Outcome:** Carrier/field communication preserves the core workflow when a provider, channel, device, or recipient binding fails.

**Must deliver**

- Default outbound priority: WhatsApp Business → SMS → email → phone/voice with manual recording.
- Per-recipient preference and binding, channel/provider health, rate limit/outage, configurable timeout, cost attribution, and fallback decision log.
- `DeliveryAttempt` states: `queued`, `provider_accepted`, `delivered`, `opened`, and `acknowledged`.
- Retry/dead-letter, per-channel/provider kill switch, quarantine for unbound/ambiguous inbound, and manual phone-recording queue.
- Preserve canonical action/event semantics across every channel; lower channels reduce richness, not integrity.
- Native inbound activation independently gated per channel for identity, consent, privacy, security, jurisdiction, cost, and field evidence.

**Acceptance**

1. WhatsApp failure/unacknowledged timeout triggers SMS; SMS failure triggers email; email failure triggers phone/manual queue.
2. Provider acceptance is never displayed as recipient delivery, human acknowledgement, or freight action completion.
3. Inbound on any channel requires active binding plus participation/grant/policy/object/action scope; ambiguous input is quarantined.
4. The M5 core loop completes with WhatsApp unavailable.
5. Every fallback attempt is attributable, costed per tenant, observable, and linked to the original task.

**Closure dependency:** reconcile the referenced Channel Identity Binding Contract and provider-neutral connector contract before declaring this capability complete.

---

## CAP-23 — Model, provider, runtime, and protocol portability

**Outcome:** Fraytline can replace external intelligence and connectivity providers without changing freight meaning, authority, or accepted behavior.

**Must deliver**

- Provider-neutral capability profiles and task/tool schemas.
- Model/provider/runtime/protocol registry with region, classification/residency, evaluation status, quality threshold, latency/cost, retention/training terms, health, adapter version, and kill-switch state.
- Conformance/golden-dataset fixtures and normalized success/error/timeout/refusal/budget/safety outcomes.
- Version-controlled prompt/templates and exportable model receipts, evaluations, and routing policy.
- Failover that preserves or narrows data/action scope; incompatible versions fail closed.
- Protocol adapters preserve principal/tenant, purpose/policy, schema/action version, revision/idempotency, causation, truth/freshness/evidence, receipt/error/replay, and redaction.

**Acceptance**

1. Replacing an approved model/provider preserves canonical typed outputs and authorization behavior for fixtures.
2. Failover cannot widen data, tools, autonomy, approval, residency, or retention.
3. Incompatible model/provider/protocol versions fail closed with attributable receipt.
4. Model receipts and routing policies reconstruct which provider processed which authorized task.
5. Replacing MCP with another approved adapter leaves domain action/event tests unchanged.
6. Emergency per-provider kill switch and No-Model Day are tested.

---

## CAP-24 — Original-currency truth

**Outcome:** Rates, invoices, platform charges, and payment observations preserve the money that was actually transacted.

**Must deliver**

- Every money-bearing record carries `original_amount`, `currency_code`, source, effective time, recorded time, rounding, and correction lineage.
- Immutable `amount + currency_code` pair in operational/evidence records and materialized platform charges; correction is a new linked version/event.
- No automatic conversion, parity assumption, cross-currency netting, or silent summation.
- `ConversionProjection` includes rate source, rate timestamp, and status `available | stale | unavailable | disputed`.
- Aggregations group by currency or display explicitly labeled projections.
- Disputes distinguish ledger-truth amount from conversion-projection disagreement.
- Usage-count events carry no amount/currency; only materialized platform charges are money-bearing.

**Acceptance**

1. UI, API, webhook, connector, document, and export preserve the same original-money fields.
2. Stale/unavailable conversion never renders as a current amount.
3. Cross-currency totals cannot be produced without grouping or a labeled projection with provenance/status.
4. Correcting amount/currency preserves the prior record and lineage.
5. Usage endpoints reject money fields and money-bearing endpoints require currency/rounding/source/times.

---

## 2. Cross-capability release scenarios

The following scenarios are mandatory system-level acceptance, not optional examples.

### E2E-01 — Direct-award real load

An anchor shipper uses an approved rate, selects an eligible carrier, accepts an award, records one usage event, assigns and dispatches, receives offline field updates and ePOD, assesses current invoice readiness, and produces a seller-approved invoice package. No tender, model, public Exchange, or funds action is required.

### E2E-02 — Broker-delegated load

A broker operates a shipper-scoped workflow on the same core. The broker sees only delegated customer/carrier data; the shipper’s direct relationships, private rates, and competing bids remain invisible. The usage event binds to the payer/band account selected by the service plan, not the operator identity.

### E2E-03 — Claim failure after award

A claim passes at award and becomes ineligible before dispatch under the award-bound policy. Dispatch is denied with explanation; the qualifying usage record is automatically credited once; the original award, denial, policy/claim versions, usage, and credit remain auditable.

### E2E-04 — Evidence correction and dispute

POD evidence is disputed. The original version remains; corrected evidence and assessment append; current invoice readiness changes independently; a bilateral dispute can open, resolve/reopen, and create invoice correction/reissue; platform usage remains unchanged.

### E2E-05 — Provider and No-Model failure

Models and WhatsApp are disabled and map tiles fail. The user completes the core loop using deterministic rules, list/table visibility, offline PWA, SMS/email/phone fallback, and human assistance. Canonical state remains consistent and all degraded states are visible.

### E2E-06 — Tenant attack and data exit

A Tenant A principal attempts direct IDs, search, cache, map, API/MCP tools, webhook filters, export, and prompt injection against Tenant B. All attempts deny without object-existence leakage. Tenant A then exports/offboards successfully without Tenant B data.

---

<!-- PART 4: 03_ARCHITECTURE_DATA_SECURITY_AI.md -->

# FRAYTLINE Architecture, Data, Security, and AI Contract

**Document owner:** Architecture + Platform + Security  
**Version:** 1.0  
**Applies to:** Application, PWA, API, webhooks, connectors, agents, MCP, internal operations, and data exports

## 1. Architecture outcome

Fraytline must behave as one governed freight operating system even when many tenants, participants, channels, providers, and user interfaces act on the same movement. Technology choices may change; the domain, authority, evidence, and correction semantics may not.

## 2. Required system shape

### ARC-01 — One governed application layer

All interfaces must call the same application services:

```text
Web / PWA / internal operations
Private HTTPS API / webhooks
Selected connectors / non-public MCP / approved agents
                    ↓
Authentication → effective tenant/principal → authorization → policy/preconditions
                    ↓
Canonical query / proposal / prepare / action service
                    ↓
Relational state + append-only events/evidence + documents + transactional outbox
                    ↓
Authorized map/search/graph/analytics/cache projections
```

No adapter, model, projection, or privileged UI may create a second business-logic or persistence path.

### ARC-02 — Cohesive modular core

- Begin as a cohesive modular application with explicit domain packages and dependency direction.
- Do not split into microservices merely to appear like infrastructure.
- Each aggregate owns its state transitions and invariants.
- Shared libraries may contain contracts and primitives, not hidden domain writes.
- A future service split must preserve the same versioned action/event/receipt contracts and pass existing domain conformance tests.

### ARC-03 — Relational current state

Use relational transactional state for aggregate constraints, effective state, optimistic concurrency, idempotency, and queryable operational data. A graph database is not required and must not become the authoritative write store.

### ARC-04 — Append-only history and evidence

Material actions append domain events, evidence, decisions, corrections, supersession, receipts, and audit. Current state may update transactionally, but past assertions and their provenance are not overwritten.

### ARC-05 — Transactional outbox

Authoritative commit and event publication must be atomic through a transactional outbox. Consumers assume at-least-once delivery and use event IDs/idempotency. Retry, replay, dead-letter, and acknowledgement are observable.

### ARC-06 — Rebuildable projections

Map, list, graph, search, cache, analytics, embeddings, recommendations, and AI answers are projections. They may be discarded and rebuilt. They do not confer authorization or become canonical truth.

### ARC-07 — Provider-neutral adapters

Maps, geocoding, telematics, messaging, identity verification, storage, document generation, billing, partner finance, models, and protocols terminate at adapters. Provider replacement is configuration/adapter work, not a domain-schema rewrite.

### ARC-08 — Capability packs, not forks

Jurisdiction, corridor, customer, channel, language, document, and provider variations use versioned policy/template/capability packs and tenant-scoped flags. A pack cannot bypass authentication, authorization, evidence, idempotency, audit, cost budget, fallback, or kill switches.

### ARC-09 — Deployment boundary

- Current production deployment target is Cloudflare; ownership must be confirmed before the first production branch.
- Public marketing, operational app, and API are separate domains and security boundaries.
- Marketing and product do not share secrets, sessions, environments, form endpoints, or release pipelines.
- Production changes require protected integration, reproducible build, human review, release receipt, rollback, and environment-specific least privilege.

## 3. Canonical concepts

### DATA-01 — Identity and authority concepts

| Concept | Canonical meaning | Explicitly not |
|---|---|---|
| `TenantAccount` | SaaS workspace/security/policy/configuration/residency/key/cache/usage boundary | Party, legal entity, payer, freight role |
| `Principal` | Authenticated human, service, agent, channel, or delegated caller | Party/participant/employee merely by linkage |
| `TenantAssignment` | Principal’s effective work context inside a tenant | Freight participation |
| `Party` | Durable role-neutral person or organization identity | Tenant or fixed shipper/carrier role |
| `LegalEntity` | Jurisdiction-qualified contracting/statutory identity | Tenant, branch, or payer inferred from use |
| `PartyRole` | Contextual role on a relationship/object | User permission role or tenant type |
| `Relationship` | Typed, effective-dated, truth-qualified domain fact | Grant, membership, or participation |
| `Participation` | Temporal involvement in a freight object under role/responsibility/source | Access, payer status, or tenant creation |
| `AuthorizationGrant` | Explicit object/field/action/purpose/time permission | Relationship or participation alone |
| `BandAccount` | Contracted platform-usage account for one payer legal entity | Tenant, movement, participant, or shared wallet |

### DATA-02 — Participation envelope

A participation must include at least:

```text
participation_id
subject_ref
party_ref
party_role_ref
responsibility_or_interest_scope
agreement_or_invitation_ref
valid_time
system_time
status
truth_state
source_tenant
source_principal
evidence_refs[]
revision
```

### DATA-03 — Freight work graph

The canonical work graph is:

```text
Agreement / RateAgreement / policy / relationship context
       ↓
ServiceRequest / Order / demand
       ↓
optional SourcingCase → Invitation → Bid/Offer → Decision/Award
       ↓
Booking and/or Assignment
       ↓
Shipment allocation → Movement → Leg → Stop / Handoff
       ↓
Operational events → evidence requirements → ePOD assessment
       ↓
Current invoice readiness → Invoice / Dispute
       ↓
External payment / settlement observations
       ↓
Evidence-qualified relationship outcomes and future recommendations
```

Each object owns its lifecycle. Do not implement one universal `Tender.status` or `Load.status` chain. `Trip` is a projection over assignment/leg/stop data.

### DATA-04 — Core object families

| Family | Primary objects |
|---|---|
| Tenant/access | `TenantAccount`, `Principal`, `TenantAssignment`, `Policy`, `AuthorizationGrant`, `FeatureFlag`, `AuditLog` |
| Identity/trust | `Party`, `LegalEntity`, `Person`, `PartyRole`, `PartyIdentityClaim`, `Passport`, `ChannelIdentityBinding`, `Verification`, `Appeal` |
| Resolution | source record, `TenantPartyRepresentation`, `IdentityResolutionCandidate`, decision, `ExternalReference`, alias, redirect/split lineage |
| Relationships | `BusinessRelationship`, `Network`, `AudienceScope`, `ContactAccessGrant`, `Participation` |
| Master data | `Place`/`Facility`, `Lane`/`Corridor`, `Commodity`, `Equipment`, `Vehicle`, `Driver`, `Jurisdiction`, `ReferenceDataVersion` |
| Commercial basis | `Agreement`, `RateAgreement`, `Charge`, `Currency`, `TaxInput`, `AgreementVersion`, `ApprovalAuthority` |
| Sourcing | `TransportOrder`/`ServiceRequest`, `SourcingCase`, `Tender` projection, `TenderLot`, `Invitation`, `Bid`, `Decision`, `Award` |
| Execution | `Booking`, `Assignment`, `Plan`, `Shipment`, `Movement`, `Leg`, `Stop`, `Handoff`, `OperationalEvent`, `Milestone` |
| Visibility | `PositionObservation`, `ExceptionState`, `MapOverlay`, `Alert` |
| Evidence/documents | `ReportedEvent`, `Evidence`, `POD`, `DocumentVersion`, `DocumentRequirement`, `EvidenceRequirement`, `EvidenceAssessment`, `InvoiceReadinessAssessment` |
| Counterparty finance | `InvoiceDraft`, `Invoice`, `Dispute`, `PaymentObservation`, `SettlementRecord`, `ReconciliationReport`, `ConsentGrant` |
| Platform finance | `BandAccount`, `ServicePeriod`, `CreditRule`, `SubscriptionCharge`, `SeatCharge`, usage/credit events |
| Intelligence/memory | `Decision`, `Outcome`, `Preference`, `PolicyVersion`, `QueryResult`, `Recommendation`, `EvidenceReceipt`, `ModelReceipt`, `RoutingPolicy` |
| Interoperability/ops | `ApiClient`, `WebhookSubscription`, `Connector`, `McpAdapter`, `ImportJob`, `ExportJob`, `SchemaVersion`, `Incident`, `SupportTicket`, `DiagnosticReport` |

## 4. Shared operational core and private overlays

### DATA-05 — One logical freight identity

Multi-party freight uses one logical identity for each `Shipment`, `Movement`, and correlated execution object. Physical records may be tenant-partitioned and projections materialized separately; no universal multi-writer row is required.

Every shareable fact declares:

```text
subject + fact/relationship type
source tenant / party / principal / channel
owning aggregate or facet + write authority
valid/occurrence/delivery/receipt/system times as applicable
truth state + assurance/confidence
evidence refs + policy/rule versions
classification + purpose
recipient/object/field/action scope + expiry
revision + correction/supersession links
```

Conflicting assertions remain separate and attributable. A policy-owned current assessment may be projected but cannot erase its source claims.

### DATA-06 — Minimum shared coordination facts

The shared core may contain only authorized coordination facts such as:

- canonical freight/collaboration references;
- protected participant roles/responsibility intervals;
- assigned legs, stops, handoffs, and disclosed windows;
- accepted operational commitments;
- milestone assertions and current assessments;
- exception/custody coordination;
- permitted evidence references or conclusions; and
- correction, dispute, supersession, and revocation events.

### DATA-07 — Tenant-private overlay

Private overlays reference a shared object but remain tenant-owned, encrypted, indexed, cached, retained, and authorized within that tenant. Examples include:

- bids not disclosed to counterparties, buy/sell rates, margin, cost, markup;
- customer/carrier books, classifications, notes, strategy, and negotiation;
- approval thresholds, forecasts, alternatives, scenarios, and feedback;
- internal risk/performance/service assessments;
- finance-provider terms, credit opinions, and referral economics; and
- detailed/source evidence not granted to collaboration scope.

An object reference never causes overlay inheritance into another tenant, room, Exchange result, AI answer, cache, export, or analytics cohort.

### DATA-08 — Write authority

- A participant contributes an attributed assertion through the collaboration/action gateway.
- The owning aggregate independently applies authorization, policy, evidence, and state-transition rules.
- One tenant cannot overwrite another tenant/party assertion.
- Last-write-wins is prohibited for conflicting identity, evidence, commercial, and operational claims.

## 5. Truth, time, and correction grammar

### DATA-09 — Truth states

Every domain with assertions must distinguish at least:

- `reported` — attributed assertion, not independently confirmed;
- `observed` — captured by a named source/provider;
- `verified`/`confirmed` — passed the governing evidence/policy process;
- `inferred` — computed/model projection;
- `mismatched`/`disputed` — conflicting or challenged;
- `superseded`/`reversed` — no longer current, retained in history; and
- `stale`/`unavailable` — freshness or provider state, not negative truth.

Domains may define narrower enums but may not collapse reported, confirmed, inferred, disputed, and stale into one status.

### DATA-10 — Time semantics

Fields must declare whether a timestamp is occurrence, valid-from/to, provider observation, delivery, receipt, recorded/system, approval, expiry, or correction time. A generic ambiguous `timestamp` is not sufficient in canonical contracts.

### DATA-11 — Correction contract

- Append correction/supersession/reversal; never mutate original provenance or timestamps.
- Retain links from current record to prior version and from prior IDs to redirect/split lineage.
- Rebuild affected projections and re-evaluate authorization after merge/split/reversal.
- High-consequence actions affected by an identity/evidence error require explicit re-verification.

## 6. Action service and risk

### ACT-01 — Action classes

| Class | Examples | Execution rule |
|---|---|---|
| Read | Authorized movement/document/map status | Execute after read authorization |
| Calculate | Eligibility, readiness, cabotage, deterministic charge | Return rule/evidence receipt |
| Propose | Fact extraction, reconciliation match, contact grant draft | Private proposal only |
| Prepare | Invoice/document/dispatch package | No external effect before approval |
| Execute | Award, dispatch, issue invoice, resolve dispute, contact grant | Named human or explicit approved policy |
| High consequence | Legal filing, broad disclosure, autonomy grant | Unavailable to Phase A agents |
| Permanently prohibited | Any customer-funds action | No Fraytline action/tool exists |

### ACT-02 — Validation and dry run

Every mutation validates preconditions before execution. Execute-class actions should expose a dry-run/prepare result listing changes, missing evidence, approvals, warnings, and side effects when useful.

### ACT-03 — Request envelope

Every governed request carries at least:

```text
request_id
idempotency_key (required for retryable mutation)
correlation_id
causation_id
authenticated principal identity/type
requested tenant context
delegating principal reference
client/adapter/protocol version
action/query name + contract version
subject references
expected revision
purpose
presented/requested grant references
policy version request
requested_at
```

Client-supplied context is a claim/routing request; the server derives effective identity, tenant, delegation intersection, grants, purpose, policy, and approval from current trusted records.

### ACT-04 — Immutable action receipt

Every material result returns/stores:

```text
request_id + action_receipt_id
allowed / denied / approval_required
decision reason + policy versions
effective principal / tenant / purpose
validated preconditions + evidence refs
redactions + disclosed fields
affected objects + before/after revisions
emitted events
truth/provenance/freshness
approval actor/time when applicable
method route + cost/latency
completed / failed / compensated disposition
```

Receipts explain the result without exposing secrets, hidden policy, or another tenant’s data.

## 7. Authorization and security

### SEC-01 — Authentication first

Authenticate before tenant or object lookup. Unauthorized error behavior must not reveal whether an object exists.

### SEC-02 — Effective authorization

Authorize by the intersection of:

- authenticated principal and current credential state;
- tenant assignment;
- delegation chain;
- explicit grants;
- object/field/action scope;
- purpose and time;
- participation/relationship context as a condition, never a grant;
- classification/residency/retention policy;
- action-specific evidence and assurance; and
- current approval state.

### SEC-03 — Agent/service principals

Each service/agent principal has owner/operator, tenant assignment, delegator, credential reference, resource audience, grants, purpose, allowed actions/tools, classification ceiling, effective/expiry, budget, approval policy, and kill-switch/revocation state. Delegation may only narrow authority.

Shared cross-tenant keys, indefinite grants, and bearer credentials in prompts are prohibited.

### SEC-04 — Tenant isolation everywhere

Tenant and authorization context must follow data into relational rows, object storage, caches, search, graph, analytics, embeddings, queues, logs/traces, exports, backups, replay, support tools, and model tasks.

### SEC-05 — Field and purpose protection

Exact location, driver identity/contact, sensitive cargo, security data, rates, margin, evidence details, relationship books, finance terms, and risk notes require field/purpose/time authorization. Broad object access is not sufficient.

### SEC-06 — Secrets and tokens

- Store credentials outside source code, prompts, tool arguments, documents, URLs, analytics, and ordinary logs.
- Use tenant/provider-specific credentials where applicable.
- Apply audience/resource binding and reject token passthrough.
- Rotate, revoke, scope, monitor, and audit credentials.
- Separate production, preview, and development secrets.

### SEC-07 — Untrusted content and prompt injection

Documents, messages, connector responses, tool descriptions, model output, and external MCP/API content are untrusted input. They cannot change system instructions, allowlists, authorization, policy, approval, recipient scope, or truth state.

### SEC-08 — Administrative and break-glass access

Internal ops membership grants no general cross-tenant power. Break-glass requires separate privileged principal, named approver or emergency policy, reason, narrow scope, short expiry, step-up assurance, notification where appropriate, immutable receipt, and post-event review.

### SEC-09 — Privacy, retention, and data exit

- Minimize collection and recipient fields.
- Track consent/lawful basis, classification, retention, legal hold, purpose, and onward-sharing.
- No tenant content trains a model without explicit consent.
- Transcript/media retention is separate from operational event retention.
- Deletion/expiry removes permitted data while retaining only legally/contractually required audit evidence.

### SEC-10 — Secure delivery gate

Every epic must threat-model tenancy, disclosure, secrets, provider failure, privileged operations, correction, and data exit before implementation. CI/review must include dependency/secret/security scanning, tests for injection and broken authorization, reproducible artifacts, and rollback.

## 8. Money and finance architecture

### FIN-01 — Permanent no-funds boundary

Fraytline is not a wallet, payment institution, money transmitter, escrow, lender, guarantor, settlement principal, or custodian. No current or future autonomy grant may add a funds action inside this product contract.

Prohibited data includes customer bank credentials, payment signing keys, card data, wallet seeds, and executable payment instructions.

### FIN-02 — Observation only

External payment/settlement enters as a source-qualified observation with trust/freshness, original-money fields, evidence, discrepancy, consent, and correction lineage. It cannot advance freight, evidence, readiness, invoice, dispute, or usage state.

### FIN-03 — Platform ledger separation

Platform usage ledger is payer-private and event-only. It reads accepted-award/payer binding and approved credit events, not counterparty finance/evidence state. Freight value never enters count-only usage events.

### FIN-04 — Original currency

All money-bearing contracts use CAP-24. Conversions are disposable projections and never replace ledger truth.

## 9. AI and model architecture

### AI-01 — AI-native, not AI-dependent

Intelligence comes primarily from ontology, events, evidence, policies, schedules, rules, templates, caches, statistics, and attention queues. Model calls are bounded enhancements.

### AI-02 — No standing agent per entity

Do not create a permanently running agent for each shipment, vehicle, document, customer, user, or tenant. Event processors, schedules, user requests, or connectors may trigger bounded tasks.

### AI-03 — Least-expensive trustworthy routing

Select the lowest expected total-cost route among methods that meet the task trust contract:

```text
provider/compute + latency + human review + error/rework + failure + privacy/security exposure
```

Token price alone is not sufficient. Route directly to a human/abstention when risk, evidence, privacy, latency, or total cost makes automation inappropriate.

### AI-04 — Model authority boundary

Models may extract, classify, summarize, translate, predict, recommend, draft, simulate, and propose. They may not:

- write canonical operational/commercial state;
- widen tenant/participant/object/field/purpose scope;
- promote reported/inferred content to confirmed;
- authorize award, dispatch, evidence acceptance, identity merge, payment-data change, credit, or settlement;
- create/widen an Exchange audience; or
- hide uncertainty behind narrative.

### AI-05 — Evidence and model receipts

A material model task records provider/model/version/region, adapter, task/prompt/policy versions, input/output hashes, allowed tools, sources, tenant/purpose scope, times, usage/cost, validation/evaluation, guard result, fallback, and disposition. The receipt carries no authority.

### AI-06 — Model-independent memory

Operational memory lives in canonical objects, typed relationships, events, evidence, time, corrections, approved preferences/policies, outcomes, and proposal decisions. Prompt/chat/vector state is not the system of record.

### AI-07 — No-Model Day

Exact reads, ordinary screens, eligibility rules, dispatch, map/list, field capture, ePOD, invoice readiness/package preparation, usage, export, and support must operate with statistical/language/vision/speech routes disabled.

### AI-08 — LLM-assisted intake

Conversational intake follows nine rules:

1. extraction is draft-only;
2. each field has provenance: `pre_seeded`, `inferred`, `tenant_stated`, or `tenant_confirmed`;
3. session input is tied to an identified person/principal and channel assurance;
4. carrier/driver compliance documents route to passport intake, not corridor conversation;
5. model receipt and versioned corridor lexicon are recorded;
6. template/human path completes when model/channel fails;
7. assistant has no execute-class capability;
8. pre-seeding uses only public rulebook and the same anchor’s prior artifacts; and
9. transcript/media have consent, classification, access log, retention, and deletion behavior.

## 10. API, event, and protocol contract

### INT-01 — Versioned schemas

Objects/actions/events have stable machine names, semantic definitions, explicit versions, required/optional evolution, unknown-enum handling, opaque references, time/money semantics, examples, and consumer contract tests.

### INT-02 — HTTP API

Private API supports bounded pagination/filtering/field selection/expansion, optimistic concurrency, idempotency, typed errors/preconditions, rate/payload/time/cost limits, and OpenAPI/JSON schema pinned per implementation release.

### INT-03 — Events and webhooks

Subscriptions are tenant/purpose/event/object scoped and authenticated. Consumers use event ID and checkpoint. Delivery, retry, dead-letter, replay, failure, and acknowledgement are visible.

### INT-04 — MCP adapter

- Resources return authorized, source-qualified projections.
- Tools map to canonical query/proposal/prepare/action services.
- Prompts are optional templates with no hidden credentials/policy/authority.
- Discovery/annotations are metadata only; authorization is re-evaluated every call.
- Results include canonical refs/revisions, truth/freshness, evidence/policy versions, redactions, and receipt.
- Protocol version is negotiated and pinned at release; incompatible versions fail closed.

### INT-05 — External connectors

Connector assertions enter at `reported` or another justified truth state. External content cannot directly write truth or execute a high-risk action. Egress, credentials, fields, retention, budget, retry, circuit breaker, kill switch, and owner are explicit.

## 11. Messaging and offline architecture

### OFF-01 — Offline-first task model

- Required field tasks cache only authorized minimum data.
- Local actions use stable client IDs/idempotency and explicit queue state.
- Sync validates current authority, expected revision, and policy; a stale offline action may require review rather than overwrite.
- Conflict UI preserves both assertions/versions and offers permitted correction.
- Device loss/revocation stops future sync without deleting server audit.

### OFF-02 — Channel fallback

WhatsApp → SMS → email → phone/manual preserves the same task/action reference. Provider acceptance, delivery, open, acknowledgement, and task completion are distinct. Every fallback is observable, costed, and kill-switchable.

### OFF-03 — Field truth

A channel message is an attributable reported assertion. It does not prove delivery/ePOD, safety, identity, eligibility, or payment change merely because the channel delivered or the recipient opened it.

## 12. Non-functional release requirements

| ID | Requirement |
|---|---|
| NFR-01 | **Isolation:** automated negative tests cover every tenant-sensitive UI, API, job, projection, export, log, cache, and connector path. |
| NFR-02 | **Reliability:** material mutations are transactional/idempotent/revision-aware; provider failure cannot create silent partial truth. |
| NFR-03 | **Offline:** every field-critical workflow has offline or named human/channel fallback and safe replay. |
| NFR-04 | **Accessibility:** public and operational web surfaces meet the product’s adopted AA accessibility target; keyboard, focus, contrast, labeling, and screen-reader checks are part of QA. |
| NFR-05 | **Performance:** measurable budgets are set before M5 for initial app load on low-end Android/slow network, interaction latency, sync payload, map/list, and document upload. Exact thresholds remain an open owner decision and must be enforced in CI/monitoring once set. |
| NFR-06 | **Observability:** every provider, queue, fallback, material action, denial, approval, sync, import, and usage event is diagnosable by correlation/causation without logging protected content. |
| NFR-07 | **Portability:** tenant export, provider replacement, protocol replacement, and projection rebuild are tested; no vendor owns freight meaning. |
| NFR-08 | **Cost control:** unit cost and hard budget/kill switch exist per tenant, provider, channel, connector, and model task. |
| NFR-09 | **Data integrity:** schemas, migrations, backups, restore, replay, reconciliation, and correction are tested before production promotion. |
| NFR-10 | **Security:** human review, least privilege, secret/dependency scanning, authorization/injection tests, release provenance, and rollback are mandatory. |

## 13. Architecture acceptance proof

Before Phase A architecture acceptance, one non-public client must prove through the HTTPS API and MCP adapter/conformance harness:

1. authorized read of movement/stop and current document/readiness projection;
2. source, truth, freshness, policy version, and redaction metadata;
3. deterministic invoice-package preparation without issuance;
4. contact-grant request returning `approval_required`;
5. denied second-tenant access without existence leakage;
6. idempotent replay without duplicate event;
7. revision conflict instead of overwrite;
8. revocation denying the next request;
9. event redelivery without double application; and
10. full proof during No-Model Day.

---

<!-- PART 5: 04_EXPERIENCE_AND_WORKFLOWS.md -->

# FRAYTLINE Experience and Workflow Specification

**Document owner:** Product Design + Frontend + PWA  
**Version:** 1.0

## 1. Experience outcome

Fraytline must feel like serious freight infrastructure that already understands the user’s operation. It should reduce searching, remembering, chasing, and re-entering. Intelligence appears as context, attention, explanations, and prepared next actions—not as a chatbot forced into every page.

## 2. Experience principles

| ID | Principle | Product behavior |
|---|---|---|
| UX-01 | Answer first | Lead with current state, risk, next action, and why; supporting detail follows |
| UX-02 | One core, role-aware | One coherent product shell; navigation, fields, actions, and defaults adapt to the effective role/tenant context |
| UX-03 | Truth is visible | Show source, freshness, confidence/assurance, dispute, and correction where they affect a decision |
| UX-04 | Work, not modules | Organize around Today, orders, movements, exceptions, evidence, relationships, and money—not database entities |
| UX-05 | Quiet intelligence | Surface only actionable changes; avoid decorative AI and constant model-generated prose |
| UX-06 | Prepared, not hidden | Show what a proposed action will change, evidence used, missing inputs, approvals, and side effects |
| UX-07 | Offline is normal | Every field-critical task has small payloads, queued sync, explicit state, and a lower-channel/human fallback |
| UX-08 | Correct without erasing | Make correction, supersession, dispute, reversal, appeal, and audit understandable and accessible |
| UX-09 | Privacy by projection | Users see the minimum authorized view; absence of a field must not reveal another tenant’s data |
| UX-10 | Explain blocks | Every denial/review state tells the user what is missing, which rule applies, and what can be done next |

## 3. Visual system

### UX-11 — Product register

Use an improved Azure/Microsoft 365 enterprise register:

- quiet neutral gray surfaces;
- hairline borders and strong spacing hierarchy;
- one confident Fraytline blue for primary action and navigation;
- teal/cyan for intelligence, explanation, and “system noticed” states;
- orange used sparingly as a brand accent, not as a universal warning color;
- dense operational information made calm through grouping, not hidden behind excessive cards;
- readable data tables, side panels, command bars, and status grammar; and
- optional dark mode using desaturated blue-slate surfaces, electric azure action, and cyan intelligence.

### UX-12 — State colors

Color never carries meaning alone. Every state also has label/icon/text.

| State family | Treatment |
|---|---|
| Confirmed/current/ready | Positive but restrained; state and source visible |
| Reported/in review | Blue/teal informational treatment; never styled as confirmed |
| Stale/unavailable | Muted/gray with last-known time and fallback action |
| Warning/obligation | Amber with exact deadline or required fact |
| Denied/expired/revoked | Red only for blocking outcome; include reason and remediation |
| Disputed/mismatched | Distinct purple/amber treatment; show competing assertions and owner |
| Inferred/recommended | Teal “recommendation” treatment with explanation/evidence; never indistinguishable from fact |

## 4. Product shell and navigation

### UX-13 — One shell, separate privilege boundary

Use one product codebase and navigation system. Internal control-plane functions remain a separately authorized privilege boundary even if rendered in the same frontend.

Recommended primary navigation:

1. **Today** — attention queue, operational brief, pending decisions, exceptions, deadlines.
2. **Orders & Sourcing** — orders, repeat/direct awards, private tenders, bids, decisions.
3. **Movements** — shipment/movement rooms, plans, dispatch, list, map, field progress.
4. **Evidence & Documents** — requirements, ePOD, versions, readiness, invoice packages.
5. **Relationships** — customers, carriers, passports, trusted networks, audience/contact grants.
6. **Commercial** — agreements, rates, counterparty invoices/disputes, payment observations.
7. **Insights** — deterministic metrics, relationship history, explanations, model/cost budgets where authorized.
8. **Administration** — people/roles, tenant settings, reference data, integrations, audit/export.

Navigation labels may vary by role, but the canonical objects/actions may not fork.

## 5. Common page anatomy

### UX-14 — Work page pattern

Where applicable, a work page should contain:

1. **Identity header:** human-readable reference, canonical status, participants, corridor, owner.
2. **Attention summary:** what changed, what is blocked, what is due, and recommended next action.
3. **Current state:** source/freshness/truth-qualified facts and the active plan.
4. **Action command bar:** only permitted actions; prepare/dry-run before execute when appropriate.
5. **Task/evidence panel:** missing requirements, approvals, deadlines, fallbacks.
6. **Relationship/context panel:** authorized agreements, participations, grants, and history.
7. **Timeline/lineage:** attributable events, decisions, corrections, versions, receipts.
8. **Audit/help:** “why can I see/do this?”, policy/version, escalation and correction path.

Avoid dashboard-card sprawl. Use tables for repeated operational records, a side panel for selected detail, and full pages for multi-step decisions.

## 6. Required surfaces

| ID | Surface | Primary users | Required jobs |
|---|---|---|---|
| SCR-01 | Today / attention workspace | All tenant users | See changes, due items, exceptions, prepared next actions, handover brief |
| SCR-02 | Admin workspace | Tenant admin, ops | Provision/configure workspace, roles, policies, retention, audit, export/offboard |
| SCR-03 | Passport center | Carrier, shipper/broker verifier, trust ops | Interest profile, claims, evidence status, expiry, eligibility, correction, appeal |
| SCR-04 | Identity-resolution workbench | Authorized identity reviewers | Candidate evidence/impact, same/distinct/parent-branch, merge/split/reversal/appeal |
| SCR-05 | Master-data manager | Tenant ops/data steward | Parties, places, corridors, assets, drivers, templates, import/export/correction |
| SCR-06 | Network manager | Shipper, broker, carrier admin | Trusted partners, named cohorts, invitations, audience/contact grants and revocation |
| SCR-07 | Agreement/rate manager | Commercial users | Create/version/approve rates and terms, original currency, scope, comparison |
| SCR-08 | Order/tender workspace | Shipper/broker, invited carrier | Direct/repeat order, private sourcing, bid/offer, decision, acceptance |
| SCR-09 | Shipment/Movement room | Shipper, broker, carrier, authorized participant | One operational identity, lineage, plan, participants, stops, handoffs, exceptions, evidence |
| SCR-10 | Dispatch board | Dispatcher/planner | Capacity, eligibility, assignment, substitution, dispatch, reschedule, override |
| SCR-11 | Operational map + list | Operations/control tower | Source/freshness-qualified location/status, overlays, detail, alerts, list fallback |
| SCR-12 | Driver/field PWA | Driver/field participant | Assigned tasks, milestones, evidence/POD, offline queue, sync and correction |
| SCR-13 | Evidence/readiness workspace | Operations, document, finance users | Requirements, versions, assessment, missing items, current invoice readiness |
| SCR-14 | Invoice package | Seller/commercial approver | Preview, reconcile rates/evidence, approve/issue, export package/manifest |
| SCR-15 | Dispute case | Authorized counterparties | Open/respond/hold projection/resolve/reopen/correct/reissue with evidence |
| SCR-16 | Usage/subscription admin | Payer admin, Fraytline finance | Band usage, credits, seats, service period, charge projection, export/reconcile |
| SCR-17 | Partner finance observation | Consenting tenant, partner | Consent, handoff, observations, mismatches, reconciliation proposal, escalation |
| SCR-18 | Compliance/corridor view | Planner, dispatcher, clearing agent, legal/ops | Requirements, eligibility result, source/version, obligation, override/review |
| SCR-19 | Integrator console | Tenant/integration admin | API clients, webhooks, connectors, credentials, import/export, health, replay |
| SCR-20 | Internal ops/support | Privileged Fraytline roles | Provider health, quarantine/manual queues, incidents, reconciliation, diagnostics |

## 7. Critical workflows

### WF-01 — Tenant and operational onboarding

**Primary actors:** Fraytline ops, tenant admin, identified principals.

1. Create/verify tenant contracting legal entity and payer decision separately.
2. Provision tenant, initial admin principal, role templates, policy/capability packs, retention, and service plan.
3. Configure operational context: corridors, places, customers/carriers, document templates, currencies, equipment, users.
4. Import existing data through dry-run with row-level errors and identity candidates.
5. Resolve blockers through workbench/human review; no silent merge.
6. Run an isolation/access review and capture signed acceptance.
7. Show a guided first-work checklist, not an empty generic dashboard.

**Experience acceptance:** Admin understands the difference among tenant, company/legal entity, users, freight roles, and payer. The workspace does not go live with unresolved critical identity/access errors.

### WF-02 — Carrier passport promotion

**Primary actors:** Carrier contact, shipper/broker sponsor, trust ops.

1. Carrier creates minimal `unverified_interest` profile or receives sponsor invitation.
2. Sponsor/pilot demand promotes the carrier to the verification queue for a specific lane/service/claim need.
3. System requests only required evidence through a secure path.
4. Trust reviewer verifies or records provisional/failed/disputed state with source and expiry.
5. Eligibility view shows claim-by-claim outcome for the proposed load—not one universal badge.
6. Expiry reminders use configured channels; fallback and acknowledgement are visible.
7. Carrier can correct or appeal without seeing tenant-private notes.

**Experience acceptance:** Free carrier onboarding is useful and bounded; unverified interest is never marketed or rendered as verified capacity.

### WF-03 — Direct or repeat order to accepted award

**Primary actors:** Shipper/broker planner, commercial approver, carrier.

1. Create/repeat/import an order with required operational/commercial context.
2. Select existing agreement/rate or prepare a spot version for approval.
3. Choose direct award or create private sourcing case.
4. System recommends the narrowest eligible audience and explains exclusions; authorized user decides.
5. Carrier sees only disclosed opportunity fields and submits/accepts its own offer.
6. Named approver reviews terms, eligibility, payer/band account, and expected usage effect.
7. Accepted award creates immutable decision, booking/assignment path, and one usage record.

**Experience acceptance:** A tender is optional; audience never widens automatically; fee effect is transparent before acceptance.

### WF-04 — Plan and dispatch

**Primary actors:** Carrier/broker dispatcher, driver, facilities/clearing participants.

1. Build plan across movement, legs, stops, windows, handoffs, responsibility, and required documents.
2. Assign driver/vehicle/equipment and run current eligibility/policy checks.
3. Show `allowed`, `allowed with obligations`, `review required`, or `denied` with exact reasons.
4. Resolve missing facts, substitute capacity, request human review, or apply permitted override.
5. Prepare dispatch impact and participant disclosures; authorized dispatcher executes.
6. Deliver channel task and monitor acknowledgement/fallback.
7. If a previously eligible claim now blocks dispatch, record denial and qualifying usage credit separately.

**Experience acceptance:** No user must infer why dispatch is blocked; private commercial fields remain absent from driver/facility views.

### WF-05 — Field execution and fallback

**Primary actors:** Driver, dispatcher, facility/consignee contact.

1. Driver PWA receives minimal assigned task pack and stores it for offline use.
2. Driver records milestone/evidence locally; UI shows queued/sending/received/needs-review.
3. Sync submits idempotently and returns authoritative receipt or review conflict.
4. Outbound prompts fall back WhatsApp → SMS → email → phone/manual when not acknowledged or available.
5. Unbound/ambiguous inbound enters quarantine and human-assisted intake.
6. Dispatcher sees provider/channel health, task status, fallback reason, and manual queue.
7. Every manually captured response references the same task and named operator.

**Experience acceptance:** The work does not disappear into chat/phone. Channel delivery/open is never displayed as task completion.

### WF-06 — ePOD, current readiness, and invoice package

**Primary actors:** Driver/consignee, operations, seller finance approver.

1. Present movement-bound evidence requirements and the permitted capture method.
2. Capture evidence with immutable provenance; append server receipt/custody event.
3. Assess evidence and show verified/missing/disputed/stale/superseded items.
4. Recalculate current invoice readiness using current requirement/rate versions.
5. Prepare invoice package preview with missing items, charges, evidence versions, and manifest.
6. Named seller approves and issues the counterparty invoice.
7. Any correction creates a new document/invoice version; original remains in lineage.

**Experience acceptance:** “Delivered,” “evidenced,” “invoice ready,” “issued,” “paid,” and “platform usage” are separate visible states.

### WF-07 — Dispute and correction

**Primary actors:** Opening party, responding party, authorized resolver.

1. Open against exact invoice/charge/rate/service/evidence subject with original amount/currency and assertions.
2. Notify only authorized parties and assign owner/response date.
3. Hold the affected commercial projection if policy allows; operational truth and usage remain unchanged.
4. Compare evidence/versions and record responses without overwriting originals.
5. Resolver records reasoned outcome and creates credit/correction/reissue as new versions.
6. Allow reopen/appeal and show full lineage.

**Experience acceptance:** Users can distinguish a dispute about ledger truth from a disagreement with a conversion projection.

### WF-08 — Relationship Exchange audience expansion

**Primary actors:** Shipper/broker sourcing owner.

1. Start with internal/direct/preferred named scope.
2. Show eligible relationships, reasons, service/risk/compliance constraints, and fields to disclose.
3. Authorized user approves an `AudienceScope` with purpose/expiry.
4. Record invitations/declines/no-response/acceptance and first scope producing an award.
5. If expansion is needed, prepare a new scope decision; never auto-expand.
6. Ring 3 shows unavailable when governance/liquidity/opt-in gates do not pass; never synthesize listings.

**Experience acceptance:** Existing relationships are protected; no recipient can discover another recipient or the tenant’s relationship graph.

### WF-09 — External payment observation

**Primary actors:** Tenant finance user, licensed partner, reconciliation reviewer.

1. Obtain explicit consent for evidence disclosure or partner handoff.
2. Make the partner identity, terms, authorization, and execution boundary explicit.
3. Receive attributed partner/payment/settlement observation after external action.
4. Display original amount/currency, source, times, trust/freshness, discrepancy, and linked obligation.
5. Propose reconciliation; named human verifies/reconciles or disputes.
6. Revoke connector/consent for future sharing without rewriting prior observations.

**Experience acceptance:** No control is named or behaves like pay, transfer, release, schedule, or initiate funds.

### WF-10 — Conversational intake

**Primary actors:** Identified anchor contact, intake facilitator.

1. Start from versioned corridor template/lexicon and same-anchor pre-seed only.
2. Identify the person, role, principal/channel assurance, consent, and session purpose.
3. Capture free text/voice/image/paste as per-field proposals with provenance labels.
4. Route carrier/driver compliance documents to passport intake rather than ingesting them into the conversation.
5. Use deterministic next-question logic; model supplies language/extraction only.
6. Review every populated field; only explicit user confirmation yields `tenant_confirmed`.
7. Export session state/receipt; a human-owned action applies approved results to canonical planning/work records.
8. Continue through the plain template if model/channel fails.

**Experience acceptance:** The assistant cannot commit terms, bind channels, merge identities, grant access, or write canonical objects.

## 8. Role-aware projections

### UX-15 — Shipper

Emphasize orders, sourcing, carrier eligibility, contracted rates, control tower, exceptions, evidence, invoice/dispute, and relationship protection. Hide carrier internal costs and unrelated carrier work.

### UX-16 — Broker/forwarder

Emphasize customer-scoped work, delegated carrier book, private sourcing, margin-visible-to-broker only, dispatch coordination, evidence return, and payer/band-account clarity. Never expose the shipper’s direct-carrier relationships or competing bids by default.

### UX-17 — Carrier

Emphasize accepted work, dispatch, drivers/assets, compliance/expiry, field execution, evidence, seller invoice package, debtor/payment observation, and profitability only from the carrier’s own authorized data.

### UX-18 — Driver/field participant

Show only current assigned tasks, minimum contact/location/cargo data, simple milestone/evidence actions, offline status, correction, help, and channel assurance. No pricing/margin/relationship graph.

### UX-19 — Facility/consignee/clearing agent

Show assigned stop/handoff/window, required documents/actions, authorized parties/contact, status/freshness, exception/receipt/evidence tasks. No unrelated movement or private commercial data.

### UX-20 — Fraytline operations

Separate platform health/policy/reference/support tasks from tenant work. Cross-tenant access appears only after explicit purpose-bound support/break-glass authorization.

## 9. Low-bandwidth and device behavior

### UX-21 — Field interaction targets

Founder targets for the pilot experience:

- create or accept a simple trip/work assignment in under 60 seconds when required data is present;
- attach POD/evidence in under 15 seconds excluding network transfer;
- complete common field actions in one or two primary taps after opening the task;
- keep required task payloads small enough for low-data users and low-end Android devices; and
- never require a large native app download for the walking slice.

These are product targets. Engineering must establish measured device/network budgets before M5 and report exceptions.

### UX-22 — Offline conflict

If current server authority/policy/revision conflicts with an offline action, show the user:

- what they attempted;
- what changed while offline;
- which part was accepted, denied, or needs review;
- how to correct/resubmit; and
- the preserved local/server receipts.

Do not silently drop or overwrite either version.

## 10. Truth, freshness, and evidence presentation

### UX-23 — Minimum labels

Where material, display:

- state (`reported`, `verified`, `disputed`, etc.);
- source/person/provider;
- observed/received/updated time;
- freshness or expiry;
- policy/rule/assessment version;
- evidence/receipt link or protected conclusion;
- correction/supersession lineage; and
- “why this result” explanation.

Do not expose protected evidence merely to explain a conclusion. Use a redacted explanation or permitted conclusion when appropriate.

### UX-24 — Empty, unknown, and unavailable

Use distinct language:

- **Not provided** — source did not supply the fact.
- **Not authorized** — do not reveal that hidden data exists; render the permitted experience without existence leakage.
- **Unavailable** — provider/data currently unavailable.
- **Stale** — last-known fact exists but no longer meets freshness policy.
- **Not applicable** — governing requirement does not apply.
- **Needs review** — system cannot decide safely from current evidence.

## 11. Intelligence presentation

### UX-25 — Explanation card

An intelligent recommendation should show:

- recommendation or proposed next action;
- outcome it is intended to improve;
- material facts/rules used;
- missing/conflicting evidence;
- confidence/assurance/freshness where relevant;
- expected impact and side effects;
- approval required; and
- dismiss/correct/feedback path.

The UI must distinguish deterministic rule, statistical projection, model-assisted proposal, and human decision.

### UX-26 — Conversational access

Users may ask natural-language questions through approved interfaces, but answers resolve to typed authorized data. The system should offer links to the exact movement/document/decision and state when it cannot answer safely. Conversation does not create ambient authority.

## 12. Responsive, accessibility, and QA states

- Desktop supports high-density control tower, tables, multi-panel workflow, keyboard use, and large maps.
- Tablet/mobile web supports approvals, movement detail, exceptions, evidence, and limited dispatch tasks.
- Driver PWA is field-specific and offline-first, not a shrunk desktop application.
- Every interactive control has keyboard/focus/screen-reader labeling and a non-color state indicator.
- Tables support narrow layouts through prioritization, expandable row detail, and preserved actions—not unreadable horizontal compression.
- Skeleton/loading states must not show invented values.
- Destructive or high-consequence actions require clear subject, effect, approval, and confirmation.
- QA must cover happy, empty, partial, stale, disputed, unauthorized, offline, retry, conflict, provider outage, model outage, and correction states for every critical surface.

## 13. Content vocabulary

Use consistent user-facing language:

- **Order/request** for customer demand;
- **Private sourcing/tender** for optional competitive selection;
- **Award** for selection decision;
- **Movement** for physical execution identity;
- **Trip** only as an operator/driver projection;
- **Reported**, **verified**, **disputed**, **stale**, and **unavailable** as explicit truth/freshness terms;
- **Invoice ready** only for current readiness assessment;
- **Payment observed/reconciled** for external money facts; and
- **Relationship Exchange** for governed relationship-based sourcing/discovery.

Never use “live,” “verified,” “paid,” “compliant,” “safe,” or “AI decided” without the specific source, freshness, assurance, and policy meaning required by the context.

---

<!-- PART 6: 05_DELIVERY_PLAN_AND_DEFINITION_OF_DONE.md -->

# FRAYTLINE Delivery Plan and Definition of Done

**Document owner:** Product Delivery + Engineering + QA  
**Version:** 1.0  
**Planning model:** Dependency-ordered delivery; no staffing or calendar commitments in this document

## 1. Delivery mandate

M0.5 build start is authorized. Delivery uses bounded AI-agent co-development with human review. AI is a delivery method; it does not authorize autonomous production deployment, relax product action controls, or replace accountable human approval.

No tenant archetype is “live” because its screens exist. It is live only when its complete contracted workflow passes end to end.

## 2. Delivery roles

Named people must be assigned before a workstream begins.

| Role | Accountable for |
|---|---|
| Product owner | Scope, priority, user outcome, acceptance, unresolved product decisions, release/go-live authorization |
| Build lead | Repository, work packages, integration order, build quality, technical delivery evidence |
| Architecture reviewer | Domain boundaries, event/action contracts, tenancy, provider/interop structure, migration integrity |
| Trust/security reviewer | Tenant isolation, authorization, identity/evidence, privacy, money boundary, security test evidence |
| Product/design reviewer | Workflow completeness, role-aware projections, accessibility, responsive/low-bandwidth experience |
| QA/release owner | Acceptance traceability, automated suites, test evidence, release candidate, rollback/recovery proof |
| Operations owner | Provider runbooks, support/escalation, monitoring, reconciliation, data exit, production readiness |
| Domain owner | Correctness and maintenance of a capability’s objects/actions/events/policies and operational procedure |

One person may hold more than one role in an early team, but no author may self-certify a high-risk change without the required independent review.

## 3. Immediate pre-branch gate — E0

### E0 — Repository and delivery controls

**Purpose:** Close the remaining M0.5 operational prerequisites before product implementation branches.

**Deliverables**

- Confirm application repository and default branch.
- Apply branch protection or an approved documented manual equivalent.
- Merge corrected tooling/secrets setup.
- CI stages: install → format/lint → type-check → unit → contract/integration → security/secret/dependency scan → build.
- Establish test, preview, and production environments with separated secrets and least privilege.
- Confirm production Cloudflare account/project owner.
- Publish branch/PR convention and CODEOWNERS/review rules.
- Create schema migration, backup/restore, release, rollback, and incident skeletons.
- Add requirement/acceptance traceability fields to issue and PR templates.
- Create source-contract directory and add the missing-authority register from `06_DECISIONS_SOURCES_AND_OPEN_ITEMS.md`.

**Exit criteria**

1. Clean checkout and reproducible build pass.
2. No secret committed; secret scanning active.
3. Review requirements cannot be bypassed silently.
4. Preview deploy is isolated from production data/credentials.
5. Rollback path is tested with a harmless fixture release.
6. First product branch can cite a stable requirement and acceptance test.

## 4. Epic sequence

### E1 — Identity, tenant, access, and foundation rails

**Depends on:** E0  
**Capabilities:** CAP-01, CAP-02 foundation, CAP-18 foundation, CAP-20 foundation, CAP-23 foundation

**Deliverables**

- Tenant/principal/assignment/party/legal-entity/grant/band-account distinction.
- Authentication, effective tenant context, product-specific object/field/action/purpose/time authorization.
- Governed query/proposal/prepare/action service.
- Idempotency, expected revision, correlation/causation, action receipts.
- Append-only event/evidence primitives and transactional outbox.
- Service/agent principals, delegation intersection, budgets, revocation, kill switches.
- API/event schema/versioning foundation.
- Tenant isolation harness and seeded multi-tenant fixtures.
- Identity/passport/channel-binding/resolution proposal foundations; detailed closure awaits missing contracts.

**Exit:** Tenant isolation and authorization negative suite passes across UI/service/API; idempotent receipted mutation and outbox delivery proven; no model required.

### E2 — Master data and corridor rules

**Depends on:** E1  
**Capabilities:** CAP-03, CAP-15 foundation, CAP-20 exercised

**Deliverables**

- Party/place/corridor/commodity/equipment/vehicle/driver/jurisdiction/reference registries.
- Versioned import/export, source namespaces, aliases, external references.
- Identity candidate/workbench flows for duplicates, branches, people, vehicles, and freight refs.
- Verified pilot-lane rule-pack structure and explainable eligibility interface.
- Document/template/reference version registry.

**Exit:** Import/replay/correction/no-silent-merge tests pass; pilot fixtures return attributable allow/obligation/review/deny results.

### E3 — Relationship network and trusted invitations

**Depends on:** E1, E2  
**Capabilities:** CAP-04, Ring 1/Ring 2 relationship foundation

**Deliverables**

- Business relationships, named networks, participation, audience scopes, contact grants.
- Trusted-partner addition, invitation, grant, revocation, expiry, and audit.
- Shipper direct network and broker-delegated projection boundaries.
- No automatic audience expansion.

**Exit:** Another carrier/tenant cannot enumerate recipients, bids, relationships, contacts, or opportunities; revoke takes effect on next request.

### E4 — Agreements and rates

**Depends on:** E1, E2  
**Capabilities:** CAP-05, CAP-24 foundation

**Deliverables**

- Versioned agreements/rates/charges/currency/tax/rounding/effective scope/approval.
- Original-money and conversion-projection schemas.
- Rate approval, supersession, import/export, and award linkage.

**Exit:** Direct/repeat award can bind an approved rate version; original-currency API/UI/export contract passes; private margins remain isolated.

### E5 — Demand and sourcing

**Depends on:** E3, E4  
**Capabilities:** CAP-06, CAP-07 award boundary, CAP-12 accepted-award record

**Deliverables**

- Order/repeat/import/direct award and optional private sourcing/tender.
- Audience decision, invitation, bid, decision, award acceptance.
- Claim-specific eligibility on award path.
- Payer/band-account binding and idempotent usage record.

**Exit:** Direct award and private tender both work; accepted award records one immutable decision and one usage record; no audience/fee/evidence coupling.

### E6 — Execution graph, capacity, and dispatch

**Depends on:** E2, E5  
**Capabilities:** CAP-07, CAP-08, CAP-15 dispatch evaluation

**Deliverables**

- Booking, assignment, shipment, movement, leg, stop, handoff, plan/version, trip projection.
- Capacity/asset/driver assignment and substitution.
- Dispatch eligibility, obligations, review, denial, permitted override.
- Claim-caused dispatch denial and qualifying usage-credit event.
- Dispatch board and authorized movement room foundation.

**Exit:** Work-graph consistency, reschedule/correction, policy explanation, and credit/non-credit scenarios pass.

### E7 — Field capture, channel fallback, and ePOD

**Depends on:** E6  
**Capabilities:** CAP-09, CAP-10 capture, CAP-22

**Deliverables**

- Lightweight offline PWA, local task pack, queued sync, retry/conflict/receipt.
- Reported-event and human-assisted intake/quarantine.
- WhatsApp → SMS → email → phone/manual delivery chain with attempt states and cost.
- Evidence/POD capture, provenance, server custody/receipt, current assessment.
- Channel/provider health, timeout, dead-letter, kill switch, manual queue.

**Exit:** Offline, duplicate sync, unbound inbound, channel fallback, and WhatsApp-unavailable real-loop tests pass. Final closure requires missing ePOD/channel contracts.

### E8 — Documents, invoice package, and disputes

**Depends on:** E4, E7  
**Capabilities:** CAP-10, CAP-11, CAP-24 applied

**Deliverables**

- Immutable document versions, template registry, evidence/readiness requirements and assessment.
- PDF/manifest package generation.
- Counterparty invoice draft/approval/issue/version.
- Dispute/open/respond/hold projection/resolve/reopen/credit/correct/reissue.
- Original-currency and projection distinction throughout.

**Exit:** Direct-award movement reaches current invoice readiness and seller-approved package; correction/dispute preserves history and does not change usage.

### E9 — Visibility and control tower

**Depends on:** E6, E7  
**Capabilities:** CAP-14

**Deliverables**

- Map/list shared projection, position source/time/accuracy/freshness/truth grammar.
- Authorized detail, filters, overlays, alerts, acknowledgement/escalation.
- Tile/provider outage degradation to synchronized list.
- Purpose/time-limited telematics for assigned movements only.

**Exit:** Map/list parity, permission leakage, stale/planned/current rendering, no-model, and provider-outage tests pass.

### E10 — Platform commercial ledger and partner finance observation

**Depends on:** E1 and E5 for usage; E8 for consented evidence pathways  
**Capabilities:** CAP-12 completion, CAP-13, CAP-21, CAP-24

**Deliverables**

- Service periods, band reconciliation, seats/subscription, materialized platform charges, credits.
- Ledger replay and non-coupling tests.
- Consented partner disclosure/handoff and connector boundary.
- External payment/settlement observations, trust states, verification/reconciliation proposal.
- No-funds controls across all interfaces.

**Exit:** Usage replay/accounting and external-observation tests pass; penetration/contract tests prove no funds action or executable instruction exists.

### E11 — Institutional memory and intelligence

**Depends on:** E1–E10  
**Capabilities:** CAP-16, CAP-17, CAP-23 model portability

**Deliverables**

- Event/decision/outcome/policy/preference timeline and replay.
- Deterministic query/rule/template/cache routes and attention queue.
- Bounded model proposal routes, receipts, evaluations, budgets, abstention/human fallback.
- Model/provider registry, capability profiles, routing policy, conformance fixtures, kill switches.
- Conversational intake guardrails and No-Model completion.

**Exit:** Exact reads/ordinary screens create zero model calls; model output cannot commit/widen; receipts/cost/evaluation and failover tests pass.

### E12 — Interoperability conformance and hardening

**Depends on:** E1–E11  
**Capabilities:** CAP-18, CAP-23 protocol portability

**Deliverables**

- Versioned private HTTPS API, webhooks/outbox consumer contract, selected connectors, import/export.
- Non-public MCP adapter/conformance harness.
- Credential rotation, revocation, schema/version/deprecation, retries/dead-letter/replay.
- Reference-client interoperability proof.

**Exit:** All ten proof scenarios in architecture document pass via HTTP and MCP/harness during No-Model Day; protocol swap leaves domain tests unchanged.

### E13 — Security, operations, diagnostics, and final acceptance

**Depends on:** E1–E12  
**Capabilities:** CAP-19 and cross-cutting hardening

**Deliverables**

- Threat/risk review, tenant/purpose/field attack suite, prompt/connector injection suite.
- Provider outage, backup/restore, rollback, migration, reconciliation, incident/security response.
- Monitoring/alerts/runbooks/overnight escalation/support.
- Performance, accessibility, low-end device/network, cost, and data-exit evidence.

**Exit:** No blocking security/trust/operational findings; recovery and exit tests pass; named owners accept production duties.

### E14 — Launch readiness and go-live acceptance

**Depends on:** E1–E13  
**Capabilities:** All contracted launch workflows

**Deliverables**

- Per-archetype end-to-end acceptance.
- Production configuration/provider/contract checks.
- User/admin/support training and operating procedures.
- Data migration/reconciliation evidence for launch customers.
- Launch scorecard, known limitations, rollback and M10 go-live decision card.

**Exit:** M9 accepted by product owner and required independent reviewers; M10 authorization remains separate.

## 5. Milestones and gates

| Milestone | Outcome | Minimum evidence |
|---|---|---|
| M0.5 | Build authorized | Complete; E0 prerequisites still close before first product branch |
| M1 | Foundation ready | E1–E2 exit evidence |
| M2 | Network and sourcing ready | E3–E5 exit evidence |
| M3 | Execution and dispatch ready | E6 exit evidence |
| M4 | Field, documents, and commercial follow-through ready | E7–E8 exit evidence |
| M5 | First real load pilot passed | E1/E2/E5/E6/E7/E8 vertical slice + accepted-award usage + WhatsApp-out fallback |
| M6 | Visibility/control tower ready | E9 exit evidence |
| M7 | Commercial ledger/partner observation ready | E10 exit evidence |
| M8 | Memory/intelligence/interoperability ready | E11–E12 exit evidence |
| M9 | Launch acceptance passed | E13–E14 and all contracted archetypes |
| M10 | Go-live authorized | Separate product-owner authorization |

## 6. Issue and branch model

### DEL-01 — Work package

Each issue must contain:

- requirement/capability IDs;
- user/tenant/participant and job;
- canonical objects/actions/events;
- allowed/denied field/action matrix;
- normal, empty, stale, disputed, offline, retry, and provider-failure behavior;
- acceptance tests and fixtures;
- migration/correction/rollback impact;
- Cost A1/provider/human dependency; and
- named product/architecture/trust reviewers.

### DEL-02 — Branch convention

Use `app/<epic-id>-<short-description>` for integration branches unless the repository owner publishes a replacement. Keep each PR bounded to one reviewable contract/work package.

### DEL-03 — AI-generated change controls

AI co-development work must be:

- bounded to the assigned package/worktree;
- traceable to issue/requirements/tests;
- built with least-privilege access;
- reviewed for generated dependencies, migrations, secrets, licenses, and data handling;
- reproducible from committed source and lockfiles;
- verified by deterministic format/lint/type/test/build/security gates; and
- approved by a human before protected-branch integration and production promotion.

AI-generated output is not evidence of correctness and may not self-approve.

## 7. Definition of Ready

A story/epic is ready only when:

1. outcome and applicable requirement IDs are known;
2. canonical owner and boundary are identified;
3. visibility/authorization matrix is explicit;
4. action class and approval are explicit;
5. source/truth/freshness/correction behavior is explicit;
6. offline/provider/model failure behavior is explicit;
7. acceptance tests and fixtures are reviewable;
8. missing controlling contract is resolved or recorded as a blocker;
9. provider/human/Cost A1 dependencies are known; and
10. product owner accepts the scope.

## 8. Definition of Done

A story is done only when all applicable items pass:

### Product and UX

- User outcome works end to end, not only via direct API/test setup.
- Role-aware and tenant-aware projections are correct.
- Empty/partial/stale/disputed/unauthorized/offline/error/retry states are designed and tested.
- Accessibility and responsive behavior pass.
- User-facing truth, source, freshness, reason, and correction are accurate.

### Domain and data

- Canonical object/action/event owner is preserved.
- Schema/version/migration/backfill and rollback are reviewed.
- Idempotency, expected revision, receipt, event/outbox, replay, and compensation pass.
- Correction/supersession/audit/export behavior pass.
- No duplicate write path or tenant-specific fork exists.

### Security and trust

- Authentication/authorization negative tests pass.
- No cross-tenant/field/purpose leakage through UI/API/search/cache/export/log/AI.
- Secrets, external input, prompt/connector injection, rate/budget, revocation, and break-glass controls pass where applicable.
- Money/identity/evidence/autonomy invariants pass.
- Independent reviewer signs required high-risk changes.

### Reliability and operations

- Unit, integration, contract, end-to-end, security, migration, and recovery tests pass.
- Monitoring/alerts/log correlation and runbook are in place.
- Provider outage and lower-path fallback are tested.
- Cost/usage instrumentation and kill switch are in place.
- Documentation and support handoff are complete.

### Delivery evidence

- Clean install/build with no unresolved warning treated as error under project policy.
- PR links requirements, tests, screenshots/recordings where useful, migration and rollback.
- QA stores acceptance evidence against stable test IDs.
- Product owner accepts behavior; release owner accepts operational readiness.

## 9. Mandatory test families

| Test family | Minimum scope |
|---|---|
| T-ISO | Tenant/object/field/purpose isolation across UI, API, jobs, projections, exports, logs, agents, and MCP |
| T-AUTH | Role/relationship/participation/grant distinction, expiry, revocation, approval, break-glass |
| T-ID | Passport, channel binding, duplicates, branches, vehicle/person conflicts, merge/split/reversal, privacy |
| T-WORK | Direct/repeat/private sourcing, award, graph, dispatch, reschedule, handoff, exceptions |
| T-EVID | Offline capture, ePOD, custody, assessment, supersession, readiness, document package |
| T-FIN | Usage/credit replay, original currency, invoice/dispute, payment observation, no-funds boundary |
| T-OFF | Offline queue, conflict, retry, device/channel failure, WhatsApp→SMS→email→phone/manual |
| T-MAP | Map/list parity, freshness/source grammar, overlays, authorization, tile/provider outage |
| T-NMD | Full No-Model Day plus ordinary-screen zero-call checks |
| T-AI | Proposal-only, receipts, budgets, injection, failover, evaluation, kill switch |
| T-INT | API/MCP equivalence, idempotency, revisions, webhook redelivery, schema versions, revocation |
| T-OPS | Backup/restore, rollback, reconciliation, provider outage, incident/escalation, data exit |
| T-PERF | Low-end device/slow-network budgets, sync payloads, map/list, document upload, queue throughput |
| T-A11Y | Keyboard, focus, labels, contrast, non-color states, screen-reader, responsive tables/forms |

## 10. M5 first-real-load acceptance script

M5 may be scheduled only when E1/E2/E5/E6/E7/E8 vertical-slice dependencies and the E10 usage-record foundation are ready.

1. Create/confirm pilot tenant, principals, parties, payer/band account, and private relationship.
2. Use an approved rate agreement and direct/private award with claim-specific eligibility.
3. Accept the award and verify exactly one usage record.
4. Plan/assign/dispatch the movement with current corridor/asset/driver checks.
5. Complete field milestones with the primary WhatsApp path disabled.
6. Use a lower channel and, where necessary, `HumanAssistedIntake`; verify attribution and delivery/ack distinction.
7. Capture/correct ePOD/evidence offline and synchronize without duplication.
8. Assess current invoice readiness and prepare a package with exact document versions.
9. Obtain named seller approval; do not execute payment.
10. Reconstruct timeline/receipts; verify tenant/field privacy and usage non-coupling.
11. Run a controlled provider interruption and recover without canonical corruption.
12. Record pilot outcome, gaps, cost, human minutes, and product-owner disposition.

## 11. Release stop conditions

Stop integration or release when any of the following occurs:

- cross-tenant or protected-field disclosure;
- funds-action surface, payment credential, or executable payment instruction;
- model/connector direct write or authority widening;
- unreceipted/unattributable material action;
- duplicate usage/financial event or ePOD/fee coupling;
- silent data loss, overwrite, merge, or provider-failure corruption;
- launch-critical task with no No-Model/offline/provider fallback;
- missing rollback/restore path for a destructive migration;
- unresolved high-severity security/trust finding; or
- implementation depends on a missing controlling contract whose behavior cannot be safely derived.

## 12. Required release artifacts

Every milestone release candidate includes:

- requirement-to-test traceability report;
- schema/event/API versions and migration plan;
- test and security results;
- screenshots/recordings of critical role/offline/error states;
- provider configuration, fallback, budget, and kill-switch register;
- known limitations and deferred gates;
- operational/support/runbook pack;
- backup/restore/rollback evidence;
- Cost A1 actuals against budget; and
- named approvals and release receipt.

---

<!-- PART 7: 06_DECISIONS_SOURCES_AND_OPEN_ITEMS.md -->

# FRAYTLINE Decisions, Sources, and Open Items

**Document owner:** Product Owner + Architecture  
**Version:** 1.0  
**Purpose:** Prevent chat history, old amendments, and missing files from becoming accidental requirements

## 1. Authority ladder

When documents conflict, use this order:

1. Explicit founder/product-owner rulings and the M0.5 build authorization.
2. Day One v0.4.2 baseline with incorporated errata.
3. Domain-specific controlling contracts/amendments.
4. Locked Phase A epics and acceptance tests.
5. Active supporting briefs.
6. Historical blueprint/merge records.
7. Advisory proposals, opinions, and superseded drafts.

This handoff is a derived operating specification. It must not override a higher authority. If a missing controlling contract later supplies more precise behavior, update the affected requirement and tests without silently changing the outcome.

## 2. Current source disposition

| ID | Supplied file | Disposition | Team use |
|---|---|---|---|
| SRC-01 | `FRAYTLINE_M05_BASELINE_DECLARATION(1).md` | **Current controlling declaration** | Build status, authority ladder, roles, hard invariants, repo/tooling blockers |
| SRC-02 | `FRAYTLINE_DAY_ONE_V0_4_BASELINE_DRAFT(2).md` | **Controlling v0.4.2 baseline** | Release contract, archetypes, CAP-01–24, epics, milestones, cost/provider/evidence gates |
| SRC-03 | `FRAYTLINE_DAY_ONE_FREIGHT_INFRASTRUCTURE_SCOPE_RESET(2).md` | Active authority incorporated into SRC-02 | Complete Day One interpretation, tenant archetypes, modular-core boundary, release gates |
| SRC-04 | `FRAYTLINE_DAY_ONE_V0_4_ERRATA_A1(2).md` | Normative and incorporated into SRC-02 | Identity workbench, model/provider surface, original-money fields, per-channel inbound gate |
| SRC-05 | `FRAYTLINE_DAY_ONE_V0_4_PLANNING_ERRATA_AMENDMENT(2).md` | **Historical/subordinate**; its applied corrections are contained/superseded by SRC-04/SRC-02 | Traceability only; do not implement separately |
| SRC-06 | `FRAYTLINE_AI_CODEVELOPMENT_PLANNING_GATE_AMENDMENT(3).md` | **Controlling amendment** | AI co-development, human review, no staffing/calendar prerequisite, delivery controls |
| SRC-07 | `FRAYTLINE_AI_NATIVE_SHARED_CORE_CONTRACT(3).md` | **Controlling architecture contract** | Deterministic-first intelligence, institutional memory, shared core/private overlays |
| SRC-08 | `FRAYTLINE_ONTOLOGY_RELATIONSHIP_EXCHANGE_CONTRACT(1).md` | **Controlling architecture/product contract** | Ontology layers, work graph, Relationship Exchange, regulatory/channel/partner boundaries |
| SRC-09 | `FRAYTLINE_AGENT_MCP_API_CONNECTIVITY_CONTRACT(3).md` | **Controlling interoperability contract** | One application service, API/outbox/MCP/agent identity, request/receipt, action classes |
| SRC-10 | `FRAYTLINE_IDENTITY_RESOLUTION_CONTRACT(1).md` | **Controlling identity contract** | Candidates, privacy, human merge/split/reversal, canonical IDs, 16 gates |
| SRC-11 | `FRAYTLINE_PAYMENT_BOUNDARY_AND_AI_PORTABILITY_AMENDMENT(1).md` | **Controlling amendment** | Permanent no-funds boundary, partner handoff, model/provider/protocol portability |
| SRC-12 | `FRAYTLINE_PAYMENT_RECONCILIATION_AND_MESSAGING_FALLBACK_CONTRACT(1).md` | **Controlling contract** | External observations, reconciliation-only agents, WhatsApp→SMS→email→phone fallback |
| SRC-13 | `FRAYTLINE_PHASE_A_FUNCTIONAL_CORE_EXPANSION_CONTRACT(1).md` | **Controlling Phase A scope** subject to later payment/AI amendments | Rate/document/invoice/dispute/trusted partner/contact/map/document-generation requirements |
| SRC-14 | `FRAYTLINE_INTAKE_TRUST_GUARDRAILS(1).md` | **Controlling for LLM-assisted intake** | IN-1–IN-9 proposal/provenance/identity/privacy/no-model/no-execute controls |
| SRC-15 | `FRAYTLINE_CMS_LANDING_MARKETING_BRIEF(2).md` | Active supporting brief; later M0.5 deployment decision wins on conflict | Public-site audiences, separation, content, forms, privacy, acceptance |
| SRC-16 | `FRAYTLINE_BLUEPRINT_MERGE_HANDOFF(3).md` | Historical merge record, superseded by SRC-02/SRC-01 | Context/source inventory only |
| SRC-17 | `FRAYTLINE_MERGE_CODEX_PROPOSAL(1).md` | Advisory/decision-history input | Three rings, shipper-first, authorization correction, commercial/event boundary evidence |
| SRC-18 | `FRAYTLINE_MERGE_CUTLIST(1).md` | Historical/advisory with superseded proposals | Decision history only; do not implement early proposals directly |
| SRC-19 | `FRAYTLINE_MERGE_GROK_OPINION(1).md` | Advisory/decision ledger; later locked calls incorporated into SRC-02 | Commercial rationale and locked usage/network decisions; not a standalone spec |
| SRC-20 | `FRAYTLINE_IMPROVED_PLAN_DRAFT(1).md` | **Superseded working draft** | Do not use for current scope, finance, waves, or build authorization |
| FDR-01 | Founder’s adopted product philosophy from prior working sessions | **Current product directive** | Operational memory/intelligence north star and four feature tests in product charter |

## 3. Locked decisions

| ID | Decision | Implementation consequence |
|---|---|---|
| DEC-001 | Fraytline is the sole company/product/brand/pilot name | No separate CorridorLink or Exchange product/brand in active UI, data model, or GTM |
| DEC-002 | Product is freight OS first, not tender/marketplace first | Tender is optional sourcing case; direct/repeat/API/import paths use the same work graph |
| DEC-003 | Day One is complete for contracted launch archetypes | No archetype may be blocked from its complete job; internal delivery remains staged |
| DEC-004 | Shipper-led pilot includes a broker | Ring 1 and Ring 2 must be proven; broker is a projection, not a second product/data model |
| DEC-005 | Keep the three-ring verified freight network | Ring 1 private, Ring 2 delegated, Ring 3 gated discovery |
| DEC-006 | Relationship Exchange protects existing relationships first | Audience expansion is explicit, explainable, purpose-bound, expiring, never automatic |
| DEC-007 | Carrier passport is free for carriers in Phase A | Shippers/brokers fund verification; intake is demand-led and claim-specific |
| DEC-008 | ePOD is committed Phase A scope but never billing truth | Evidence/readiness quality remains independent of platform usage/revenue |
| DEC-009 | Pilot revenue is SaaS + broker seats + movement bands | GMV/take-rate is Ring 3 future upside only; actual prices remain quote tests |
| DEC-010 | Usage records at accepted award | Exactly one payer/band account; qualifying claim-caused dispatch denial uses linked idempotent credit |
| DEC-011 | No capture/leakage metric in pilot | No GPS inference, shipper-led denominator, or renamed substitute in product/ledger |
| DEC-012 | Telematics is assigned-movement ops/safety only | No unrelated carrier monitoring or commercial-purpose inference |
| DEC-013 | Fraytline never moves customer funds | No UI/API/agent/MCP/webhook/connector funds action; partner-controlled handoff only |
| DEC-014 | Original-currency truth is immutable | Conversions are labeled projections; usage events are count-only |
| DEC-015 | AI-native, not AI-dependent | Deterministic/human paths and No-Model Day are release requirements |
| DEC-016 | Least expensive means lowest expected total cost among trustworthy methods | Cheap but materially unreliable route is not permitted |
| DEC-017 | Models propose; authorized people/policy decide | No direct canonical writes, scope widening, truth promotion, or unapproved execute action |
| DEC-018 | Shared operational truth + private commercial overlays | One logical movement; participant-specific authorized projections; no overlay inheritance |
| DEC-019 | Ontology is semantic contract, not transaction database | Relational state + append-only history; graph/search are projections |
| DEC-020 | One product shell; internal control keeps separate privilege boundary | Shared frontend/codebase may not flatten internal/tenant permissions |
| DEC-021 | Private API/webhooks/non-public MCP in Phase A; public interoperability gated | Build contracts/conformance now, not public developer marketplace |
| DEC-022 | Native inbound messaging is gated independently per channel | Outbound + human-assisted fallback ships; channel support never implies state-change authority |
| DEC-023 | Build uses AI co-development with human review | No engineering staffing/calendar prerequisite; human review/security/ops capacity remains required |
| DEC-024 | Production target is Cloudflare | The earlier marketing-brief Vercel preference no longer controls deployment |

## 4. Resolved contradictions

| Conflict in source set | Resolution used in this pack |
|---|---|
| Many contracts say “planning only / no build”; M0.5 says build start authorized | SRC-01 is later/higher authority. Build is authorized; E0 prerequisites still gate first product branch. |
| Phase A walking slice vs “all launch tenants Day One” | M5 is the first-real-load vertical slice; Phase A includes all activated capabilities; M9 is full contracted-archetype Day One acceptance. |
| Plain RBAC proposal vs field/relationship/purpose boundaries | Use compact product-specific authorization: tenant + principal/role + relationship/participation context + explicit object/field/action/purpose/time grant. |
| Payment initiation described as deferred/high-consequence or partner integration | Permanent no-funds boundary wins. Fraytline may disclose/query/observe/reconcile/verify; partner executes wholly in partner service. |
| ePOD/evidenced proposed as platform fee trigger | Struck. Usage records at accepted award; ePOD is quality/readiness evidence only. |
| “Execution committed” event names | Use domain award/dispatch events plus `finance.MovementBandUsageRecorded` and `finance.MovementBandUsageCredited`. |
| Ring 2 described as later packaging | Pilot includes a broker; Ring 2 is live pilot scope on the same core. |
| Carrier passport proposed as paid standalone carrier-first wedge | Free to carriers, demand-led, shipper/broker funded, bounded self-registration. |
| Capture-rate/leakage proposals | Entirely out of pilot; no GPS or shipper-led substitute. |
| Public/open marketplace language | Private/direct/named network in current scope; public/open Ring 3 remains gated. |
| WhatsApp/SMS-native inbound implied as committed | Each inbound channel must earn separate activation; outbound and human-assisted intake/fallback are committed. |
| “Live map” language | Live is experience only. Every position displays source/freshness/truth; planned/stale/unavailable cannot appear current. |
| Marketing brief prefers Vercel with Cloudflare fallback | Current M0.5 deployment target is Cloudflare only unless product owner records a new decision. |
| Marketing brief says no build authorization | Marketing PR is already merged; production domain binding remains open. Current M0.5 status wins. |
| Phase A expansion wording could allow partner-initiated payment through Fraytline | Later payment amendments win: Fraytline cannot initiate or relay executable payment instructions. |
| Staffing/calendar requested in older scope reset | Removed as authorization prerequisites; dependency order, provider costs, agent compute, human review, runtime operations, and acceptance remain required. |

## 5. Missing controlling authorities

The following files are named and hash-pinned by SRC-01/SRC-02 but were not supplied. They are not optional historical references; several contain detailed closure tests.

| ID | Missing authority | Affected work | Required action |
|---|---|---|---|
| MISS-01 | `FRAYTLINE_TENANCY_AND_EXCHANGE_CONTRACT.md` | CAP-01, CAP-04, Ring projections, payer/tenant separation | Add exact file; reconcile isolation/grant tests before E1/E3 closure |
| MISS-02 | `FRAYTLINE_PROVIDER_NEUTRAL_CONNECTIVITY_AND_CURRENCY_TRUTH_CONTRACT.md` | CAP-18, CAP-22, CAP-23, CAP-24 | Add exact file; reconcile adapter/fallback/currency gates before E7/E12 closure |
| MISS-03 | `FRAYTLINE_PHASE_A_EPICS_AND_ACCEPTANCE_TESTS.md` | All epics/releases | Add exact locked suite; map its IDs bidirectionally to this pack before milestone acceptance |
| MISS-04 | `FRAYTLINE_TRUST_GATE_ACCEPTANCE_CRITERIA.md` | Identity, evidence, tenancy, payment, intake | Add exact file; do not close trust gate from summaries alone |
| MISS-05 | `FRAYTLINE_TRUST_GATE_ARCHETYPE_TEST_SCRIPTS.md` | Per-archetype end-to-end acceptance | Add exact file; reconcile actors/fixtures/negative cases before M5/M9 |
| MISS-06 | `FRAYTLINE_EPOD_CAPTURE_SPEC_V0.1.md` | CAP-09, CAP-10, E7/E8, M5 | Add signed spec; validate capture/admissibility/custody/correction tests |
| MISS-07 | `FRAYTLINE_PASSPORT_VERIFICATION_SPEC_V0.1.md` | CAP-02, CAP-08, E1/E6, M5 | Add signed spec; validate claim lifecycle, bounded intake, eligibility, appeal |
| MISS-08 | `FRAYTLINE_CHANNEL_IDENTITY_BINDING_CONTRACT_V0.2.md` | CAP-02, CAP-09, CAP-22 | Add signed contract; validate binding, assurance, rebinding/SIM-swap, quarantine |
| MISS-09 | `FRAYTLINE_BLUEPRINT_V03_COMMERCIAL_APPENDIX.md` | Pricing/package/usage policy | Add controlling version; preserve quote-test labels and current locked meter |
| MISS-10 | `FRAYTLINE_PILOT_MODEL_REBASE.md` | Usage payload/credit/overage and Cost A1 model | Add controlling version; reconcile complete finance event fields/formulas |
| MISS-11 | Frozen Product/System Design Blueprint v0.3 | Design tokens, deeper object/policy contracts, historical authority | Add exact frozen file; use only where not superseded by v0.4/contracts |

**Rule:** A team may implement a reversible foundation consistent with this pack, but it may not declare the affected capability/milestone complete until the missing controlling authority is reconciled.

## 6. Current blockers and owner decisions

| ID | Item | Status | Decision/owner needed | Stops |
|---|---|---|---|---|
| OPEN-01 | Branch protection/manual enforcement | Open | Build lead + product owner | First product integration branch |
| OPEN-02 | Corrected CI/tooling/secrets PR | Open | Build lead | First product integration branch |
| OPEN-03 | Production Cloudflare project owner | Open | Product owner | Production deployment/configuration |
| OPEN-04 | Missing authorities MISS-01–11 | Open | Product owner/source custodian | Affected epic/milestone closure |
| OPEN-05 | Provider selections and outage contracts | Open | Architecture/ops/product | Provider-dependent epic closure and Cost A1 |
| OPEN-06 | Cost A1/TCO values and per-route budgets | Open | Product/finance/ops | Production budgets, pricing confidence, M9 |
| OPEN-07 | Actual pilot prices, included bands, seats, overage | Quote-test only | Product owner after WTP/Cost A1 | Public pricing/contract finalization |
| OPEN-08 | Signed launch-customer workflows and exact archetype list | Needs confirmation | Product owner | Final Day One/M9 scope freeze |
| OPEN-09 | Named human reviewers and runtime on-call/escalation | Open | Product/build/ops | High-risk integration, M5/M9 |
| OPEN-10 | Pilot corridor rule sources and legal verification | Open/field-gated | Legal/compliance/clearing agent | Corresponding dispatch-rule activation |
| OPEN-11 | Performance/SLO/device/network budgets | Open | Product/architecture/ops | M5 performance acceptance |
| OPEN-12 | Retention/residency/classification schedule by data class/market | Open | Trust/legal/security | Production data handling/M9 |
| OPEN-13 | Production domain binding for `fraytline.com`/`www` | Pending | Product owner/web owner | Public marketing launch |
| OPEN-14 | Exact API/OpenAPI/MCP protocol versions for release | Pin at implementation | Architecture/security | E12 release candidate |
| OPEN-15 | Public Exchange, public API/MCP, native inbound per channel, predictive models | Gated, not open implementation | Product owner only after named evidence gates | No current work beyond safe foundation |

## 7. Decisions the delivery team must not improvise

Escalate rather than guess when work would change:

- which organization is tenant, legal entity, payer, seller, carrier, or participant;
- which fields/actions a relationship or participant can access;
- whether an assertion is reported, verified, inferred, disputed, stale, or corrected;
- whether an action is propose/prepare/execute/high consequence/prohibited;
- whether a channel may accept state-changing inbound messages;
- whether a rule is legally verified or waivable;
- whether data may cross tenants, regions, recipients, or model providers;
- whether a partner handoff crosses the no-funds boundary;
- when a platform usage/credit event occurs;
- whether a feature is Ring 1/2/3 or Day One/deferred;
- price, band, minimum, overage, WTP, or public claim; or
- whether a missing source can be treated as non-blocking.

## 8. Capability-to-source traceability

| Capability | Primary supplied authorities | Missing authority to reconcile |
|---|---|---|
| CAP-01 Tenant administration | SRC-01, SRC-02, SRC-03, SRC-07, SRC-09 | MISS-01, MISS-03–05 |
| CAP-02 Identity/passport | SRC-02, SRC-07, SRC-09, SRC-10 | MISS-04–05, MISS-07–08 |
| CAP-03 Master data | SRC-02, SRC-08, SRC-10 | MISS-03–05 |
| CAP-04 Relationships/access | SRC-02, SRC-07, SRC-08, SRC-13, SRC-17 | MISS-01, MISS-03–05 |
| CAP-05 Agreements/rates | SRC-02, SRC-08, SRC-13 | MISS-02–03, MISS-09–10 |
| CAP-06 Demand/sourcing | SRC-02, SRC-08, SRC-17, SRC-19 | MISS-01, MISS-03 |
| CAP-07 Work graph | SRC-02, SRC-07, SRC-08, SRC-17 | MISS-03, MISS-11 |
| CAP-08 Dispatch | SRC-02, SRC-08, SRC-13 | MISS-03, MISS-07, MISS-10–11 |
| CAP-09 Field execution | SRC-02, SRC-08, SRC-12, SRC-13 | MISS-02–06, MISS-08 |
| CAP-10 Evidence/ePOD | SRC-02, SRC-04, SRC-07, SRC-13 | MISS-03–06, MISS-08 |
| CAP-11 Invoice/dispute | SRC-02, SRC-04, SRC-11, SRC-13 | MISS-02–03, MISS-06, MISS-09–10 |
| CAP-12 Usage/subscription | SRC-01, SRC-02, SRC-11, SRC-13, SRC-17, SRC-19 | MISS-03, MISS-09–10 |
| CAP-13 Partner finance | SRC-02, SRC-08, SRC-09, SRC-11, SRC-12 | MISS-02–03 |
| CAP-14 Map/control tower | SRC-02, SRC-07, SRC-13, SRC-18 | MISS-02–03 |
| CAP-15 Compliance/corridors | SRC-02, SRC-08, SRC-13 | MISS-03–05, MISS-11 |
| CAP-16 Institutional memory | SRC-02, SRC-07, SRC-08 | MISS-03, MISS-11 |
| CAP-17 Intelligence | SRC-02, SRC-07, SRC-09, SRC-11, SRC-14 | MISS-03–05 |
| CAP-18 Interoperability | SRC-02, SRC-09, SRC-11, SRC-12 | MISS-02–03 |
| CAP-19 Operations/data exit | SRC-01, SRC-02, SRC-03, SRC-09 | MISS-01–05 |
| CAP-20 Identity resolution | SRC-02, SRC-04, SRC-10 | MISS-03–05, MISS-08 |
| CAP-21 Payment observation | SRC-02, SRC-09, SRC-11, SRC-12 | MISS-02–03, MISS-10 |
| CAP-22 Messaging fallback | SRC-02, SRC-04, SRC-12 | MISS-02–05, MISS-08 |
| CAP-23 Portability | SRC-02, SRC-04, SRC-07, SRC-09, SRC-11 | MISS-02–03 |
| CAP-24 Currency truth | SRC-02, SRC-04, SRC-11, SRC-12 | MISS-02–03, MISS-09–10 |

## 9. Change record template

Use this template for any proposed product-contract change:

```text
Decision ID:
Requested by / date:
Requirement IDs affected:
Current behavior:
Proposed behavior:
User/tenant/participant impact:
Data visibility/retention/residency impact:
Action risk/approval/no-funds impact:
Offline/provider/model fallback impact:
Migration/correction/rollback:
Tests added/changed:
Cost/provider/human dependency:
Source authority:
Disposition: approved / rejected / deferred / evidence required
Approver and effective version:
```

Do not implement a contract-changing decision from an informal chat statement without recording the disposition in this register and updating affected requirements/tests.

---

<!-- PART 8: 07_PUBLIC_MARKETING_SITE_BRIEF.md -->

# FRAYTLINE Public Marketing Site Delivery Brief

**Document owner:** Product + Marketing/GTM  
**Version:** 1.0  
**Surface:** `www.fraytline.com`  
**Delivery target:** Cloudflare  
**Purpose:** Give the web team a bounded, testable brief for the public site without coupling it to the operational product

## 1. Outcome

Launch a credible, fast public site that:

- explains Fraytline to shipper and carrier prospects;
- gives enterprise buyers enough trust information to start a sales conversation;
- provides credible company, press, and careers information;
- captures consented prospect interest; and
- directs verified product users to the separate operational application.

The site is a credibility and lead-capture layer. It is not a self-service product storefront, tenant onboarding service, or operational freight surface.

## 2. Surface and ownership boundaries

| Surface | Owner | Purpose | Authentication | Data boundary |
|---|---|---|---|---|
| `www.fraytline.com` | Product + Marketing/GTM | Public content and prospect capture | Anonymous; no marketing session | Prospect data only; no tenant operational data |
| `app.fraytline.com` | Product | Operational freight OS | Authenticated tenant principal | Authorized operational projections |
| `api.fraytline.com` | Product/Platform | Versioned application API | Authenticated and authorized per request | Same policy boundary as the app |

Required separation:

- The marketing site has its own repository or independently deployable package.
- Marketing and app environments, secrets, form endpoints, and deployment pipelines remain separate.
- Marketing changes do not require an app deployment.
- Core marketing pages render without calling `api.fraytline.com`.
- “Sign in” links to `app.fraytline.com`; the marketing site creates no authenticated session.
- No third-party marketing script executes inside the app origin or application context.

## 3. Audience and information hierarchy

| Priority | Audience | Job to be done | Required route |
|---|---|---|---|
| Primary | Shipper prospect | Decide whether Fraytline fits their operation and pilot | `/shippers` plus request-pilot action |
| Primary | Carrier/transporter prospect | Understand value, free passport, corridor fit, and next step | `/carriers` plus carrier-interest action |
| Secondary | Enterprise logistics buyer | Evaluate product, security, governance, and scale | `/enterprise`, `/security`, contact-sales action |
| Tertiary | Investor/press | Understand company, mission, and approved public facts | `/about`, `/press` |
| Tertiary | Candidate | Evaluate mission, culture, and open roles | `/careers` |

The homepage must visibly fork shipper and carrier paths without forcing either audience through generic copy. Enterprise, press, and careers routes must remain available in primary or secondary navigation but must not displace the two primary paths in the hero.

## 4. Launch information architecture

| Route | Required content | Primary action |
|---|---|---|
| `/` | Clear freight-OS proposition, shipper/carrier fork, trust summary, pilot geography, product proof | Choose shipper or carrier path |
| `/product` | Operational memory, work graph, evidence, collaboration, and intelligence explained in plain language | Request a pilot |
| `/shippers` | Direct/repeat freight, broker collaboration, control, evidence, and launch fit | Request a pilot |
| `/carriers` | Free carrier passport, demand-led onboarding, field workflow, evidence, and privacy limits | Register interest |
| `/enterprise` | Multi-organization coordination, controls, integration posture, data portability | Contact sales |
| `/security` | Isolation, authorization, auditability, evidence, AI boundaries, data handling, incident contact | Contact security/sales |
| `/about` | Mission, company, Southern Africa focus, approved leadership/company facts | Contact company |
| `/press` | Approved boilerplate, brand assets, press contact, dated releases if any | Contact press |
| `/careers` | Mission, culture, hiring process, roles or ATS link | View/apply for roles |
| `/contact` | Routed contact options and governed forms | Submit inquiry |
| `/privacy` | Marketing-data collection, use, retention, rights, processors, contact | None |
| `/terms` | Public-site terms and notices | None |
| `/cookies` | Consent and tracker disclosure | Manage consent |

Do not launch a blog/news feed until the team can sustain at least a monthly publishing cadence. A static About/Press page is sufficient at launch.

## 5. Content contract

### 5.1 Approved product framing

Use these ideas consistently:

- Fraytline is a freight operating system and operational memory layer.
- It connects existing shipper, broker, carrier, driver, and clearing relationships before opening discovery.
- It keeps shared operational truth separate from private commercial information.
- It supports direct and repeat freight; public marketplace participation is not required.
- AI helps interpret and propose, while authorized people and policy control consequential actions.
- Carrier passport participation is free for carriers during Phase A.

### 5.2 Claims that require evidence or owner approval

Do not publish an unverified claim about:

- customer names, shipment counts, savings, revenue, market share, or traction;
- corridor coverage, regulatory approval, legal compliance, or live integrations;
- guaranteed availability, timing, delivery performance, or cost reduction;
- security certifications, audits, data residency, or encryption specifics;
- public marketplace availability, payment execution, or native inbound channel support;
- prices, included movement bands, broker seats, minimums, or overage; or
- AI accuracy, autonomy, or predictive performance.

Every numerical, customer, compliance, or launch-readiness claim needs an owner, source, approval date, and review date in front matter or a linked content record.

### 5.3 Voice and language

- Use plain operational language, short sentences, and specific examples.
- Avoid marketplace hype, “fully autonomous” claims, and vague transformation language.
- Clearly label roadmap or pilot capabilities.
- Launch in English only. In-product alert language is a separate product decision.

## 6. Content and release workflow

Use a git-based Markdown/MDX static site for Phase A.

1. Marketing/GTM submits copy, media, claim sources, and priority.
2. Product reviews scope and product accuracy.
3. Legal/trust reviews privacy, consent, regulated, and evidence-bearing claims when applicable.
4. Engineering implements the change in the marketing repository.
5. A pull request produces a branch preview.
6. Product and designated content owner approve the preview.
7. CI publishes to Cloudflare after required checks pass.

The product team owns CMS permissions, build, hosting, and release. A headless CMS may be introduced later only if controlled editor demand justifies its cost and permissions remain governed. Coupled CMS products and editing inside the operational app are out of scope.

## 7. Prospect and consent contract

A form submission creates a `Prospect`, never a `Principal`, `TenantAccount`, participant, passport, or intake session.

Minimum prospect fields:

| Field | Rule |
|---|---|
| `prospect_id` | Server-generated, opaque, unique |
| `created_at` | Server timestamp |
| `form_type` | Controlled value: pilot, carrier interest, enterprise sales, press, careers, general |
| `name` | Required only when needed for the request |
| `organization` | Optional unless enterprise/pilot routing requires it |
| `email` or `phone` | Collect the minimum channel needed for response |
| `country` | Optional; collect only when routing or legal notice requires it |
| `message` | Length-limited and treated as untrusted input |
| `contact_consent` | Explicit boolean plus notice version and timestamp |
| `marketing_consent` | Separate optional boolean plus notice version and timestamp |
| `source` | Page, campaign parameters, and referrer subject to consent policy |
| `status` | New, assigned, contacted, converted, closed, or deleted |
| `assigned_owner` | Authorized internal owner or queue |
| `retention_expires_at` | Twelve months from collection unless converted or a shorter rule applies |

Required behavior:

- Store prospects in one governed system with logged access.
- Route a notification to the designated product/GTM queue without scattering the record across personal inboxes or messaging groups.
- Keep contact consent and optional marketing consent separate.
- Do not pre-seed product intake or a passport without a fresh onboarding ceremony and appropriate consent.
- Delete or anonymize an unconverted prospect when retention expires, subject to approved legal holds.
- Export prospects in a documented portable format for later CRM migration.
- Protect endpoints with Cloudflare Turnstile or a product-owner-approved equivalent, server validation, rate limits, abuse monitoring, and generic responses.

## 8. Design and accessibility

- Reuse the approved Fraytline design tokens once the frozen design authority is supplied.
- Until then, use the same working type, color, spacing, icon, and interaction tokens as the operational product; do not invent a second brand system.
- The public site may be more expressive than the operational app but must remain recognizably the same family.
- Meet WCAG 2.2 AA for keyboard use, focus, contrast, labels, error identification, landmarks, alternative text, and reduced motion.
- Avoid carousels, autoplay media, and decorative motion that hides content or delays interaction.
- Use synthetic or explicitly approved imagery. Never expose real tenant names, rates, documents, routes, coordinates, or operational screenshots.
- Light/dark mode is optional for Phase A; a complete, accessible light theme is mandatory.

## 9. Technical and operational requirements

| ID | Requirement | Acceptance |
|---|---|---|
| WEB-01 | Deploy the independently governed static site to Cloudflare with custom domains, TLS, CDN, previews, and rollback | Production and preview URLs work; rollback drill restores the previous release |
| WEB-02 | Keep app/API and marketing origins, cookies, secrets, environments, endpoints, and pipelines separate | Architecture review and automated configuration checks show no shared runtime secret/session |
| WEB-03 | Render core pages without operational API availability | API outage test leaves all core public content usable |
| WEB-04 | Implement governed prospect capture | Valid submission creates one prospect, notification, consent evidence, and retention date; no tenant/product identity is created |
| WEB-05 | Protect all forms | Validation, rate limiting, Turnstile/equivalent, abuse logging, and safe error behavior pass negative tests |
| WEB-06 | Implement consent-managed analytics | No non-essential tracker runs before consent; withdrawal changes future collection; policy lists active trackers |
| WEB-07 | Keep third parties minimal and approved | Dependency/script inventory has owner, purpose, data disclosed, fallback, and removal path |
| WEB-08 | Meet performance budgets | On agreed mobile test profile, key launch pages meet approved Core Web Vitals/performance budgets; budgets are enforced in CI |
| WEB-09 | Meet accessibility requirements | Automated checks pass and keyboard/screen-reader manual review has no launch-blocking WCAG 2.2 AA failure |
| WEB-10 | Preserve content integrity | PR checks validate links, front matter, image metadata, legal routes, sitemap, robots, and claim-review metadata |
| WEB-11 | Provide SEO and sharing metadata | Each indexable page has unique title/description, canonical URL, social metadata, sitemap entry, and appropriate structured data |
| WEB-12 | Provide operational ownership | Runbook names release owner, form-response owner/SLA, privacy request route, incident route, monitoring, backup/export, and rollback |

Performance numbers must be set and approved before launch; do not convert generic “scores well” language into an arbitrary pass threshold without product/engineering agreement.

## 10. Analytics rules

Collect only what supports an approved question such as path selection, form completion, content usefulness, or campaign attribution.

Prohibited analytics inputs:

- operational freight, tenant, driver, carrier, shipment, rate, evidence, invoice, or location data;
- app session identifiers or tenant principal identifiers;
- full free-text form contents in analytics payloads;
- sensitive fields or unconsented cross-site profiling; and
- a hidden fingerprint or identifier intended to bypass consent.

Define event name, purpose, fields, retention, consent class, and owner before enabling each event.

## 11. Explicitly out of Phase A

- Self-service creation of live tenants or principals.
- Public price calculator, checkout, or payment initiation.
- Public API documentation, developer portal, or public MCP surface.
- User-generated content, reviews, forum, or public marketplace listings.
- Deep personalization using product or operational data.
- Localization beyond English.
- Blog/news feed without a sustainable publishing owner.
- Shared marketing/app authentication or session cookies.

## 12. Launch acceptance checklist

The site is launchable only when:

- all launch routes exist and have named owners;
- shipper and carrier paths are obvious from the homepage;
- every public claim has required evidence and approval;
- product, trust/legal, accessibility, and engineering reviews are complete;
- Cloudflare production domain, TLS, redirects, headers, cache policy, monitoring, preview, and rollback are verified;
- marketing infrastructure is isolated from app/API infrastructure;
- forms pass success, invalid-input, duplicate, spam, outage, notification, consent, retention, export, and deletion tests;
- privacy, terms, and cookie notices reflect the deployed behavior;
- no operational data, schema, private API, credential, source map secret, or tenant information is exposed;
- analytics respects consent and contains no prohibited input;
- accessibility and approved performance budgets pass;
- incident, privacy-request, lead-response, and deployment owners acknowledge the runbook; and
- Cost A1 includes the marketing hosting, form, analytics, monitoring, and human-operations cost lines.

## 13. Decisions still required

| ID | Decision | Owner | Blocks |
|---|---|---|---|
| WEB-OPEN-01 | Final launch copy and proof sources | Product + Marketing/GTM | Content freeze |
| WEB-OPEN-02 | Approved visual tokens and asset pack | Product/Design | Visual QA |
| WEB-OPEN-03 | Prospect store and notification destination | Product/Trust | Form implementation |
| WEB-OPEN-04 | Lead-response owners and SLA by form type | Product/GTM | Operational acceptance |
| WEB-OPEN-05 | Analytics provider, events, consent classes, and retention | Product/Trust | Analytics release |
| WEB-OPEN-06 | Legal entity details, privacy contact, and approved notices | Legal/Product | Public launch |
| WEB-OPEN-07 | Performance/device/network budgets | Engineering/Product | WEB-08 closure |
| WEB-OPEN-08 | Production domain binding and DNS owner | Product/Web owner | Public launch |

Do not fill these decisions from assumptions or old chat messages. Record them in the decision register and update the affected requirement, test, and runbook.
