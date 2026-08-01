// Commercial surface (spec SCR-14/15, CAP-11, CAP-21, WF-07/09) — invoice packages,
// dispute cases and external payment observations. Original currency is truth;
// Fraytline never moves funds — it observes payments that happen outside.
import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Banknote, Eye, Receipt, Scale } from 'lucide-react';
import {
  useStore, useActiveTenant, useTenantMovements,
  fmtMoney, ownerName, paidTotal, PAYMENT_METHOD_LABEL,
} from '@/store';
import type { Currency, Dispute, Invoice, MoneyEvent, Movement } from '@/store';
import EmptyState from '@/components/EmptyState';
import StateLabel from '@/components/StateLabel';
import { TRUST_FAMILY } from '@/components/stateGrammar';
import type { StateFamily } from '@/components/stateGrammar';
import { docReadiness } from '@/lib/readiness';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type CommercialTab = 'invoices' | 'disputes' | 'payments';

const TAB_LABEL: Record<CommercialTab, string> = {
  invoices: 'Invoices',
  disputes: 'Disputes',
  payments: 'Payment observations',
};

const INVOICE_STATE: Record<Invoice['status'], { family: StateFamily; label: string }> = {
  draft: { family: 'stale', label: 'draft' },
  ready: { family: 'reported', label: 'ready for approval' },
  issued: { family: 'confirmed', label: 'issued' },
  disputed: { family: 'disputed', label: 'disputed' },
  credited: { family: 'stale', label: 'credited' },
};

const DISPUTE_STATE: Record<Dispute['status'], { family: StateFamily; label: string }> = {
  open: { family: 'disputed', label: 'open' },
  responded: { family: 'disputed', label: 'responded' },
  'on-hold': { family: 'warning', label: 'on hold' },
  resolved: { family: 'confirmed', label: 'resolved' },
};

export default function Commercial() {
  const tenant = useActiveTenant();
  const [tab, setTab] = useState<CommercialTab>('invoices');
  const openDisputes = useStore(
    (s) => s.disputes.filter((d) => d.tenantId === s.activeTenantId && d.status !== 'resolved').length,
  );

  return (
    <div>
      {/* header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="mb-5"
      >
        <h1 className="font-display text-h1 text-text-1">Commercial</h1>
        <p className="mt-1 text-caption text-text-3">
          {tenant.name} · invoice packages, disputes and payment observations · original currency is truth
        </p>
      </motion.div>

      {/* tab bar — same idiom as the movement rail tabs */}
      <div className="mb-5 flex items-center gap-1 border-b border-line-hairline">
        {(Object.keys(TAB_LABEL) as CommercialTab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'relative px-2.5 pb-2 pt-1.5 text-micro uppercase transition-colors duration-150',
              tab === t ? 'text-teal' : 'text-text-3 hover:text-text-2',
            )}
          >
            {TAB_LABEL[t]}
            {t === 'disputes' && openDisputes > 0 && (
              <span className="ml-1 rounded-full bg-dispute px-1 font-mono text-[9px] text-canvas">{openDisputes}</span>
            )}
            {tab === t && (
              <motion.span
                layoutId="commercial-tab-underline"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                className="absolute inset-x-2 bottom-0 h-px bg-teal"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: EASE }}
        >
          {tab === 'invoices' && <InvoicesTab />}
          {tab === 'disputes' && <DisputesTab />}
          {tab === 'payments' && <PaymentsTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ---------- Invoices (SCR-14, CAP-11) ----------

function InvoicesTab() {
  const invoices = useStore((s) => s.invoices.filter((i) => i.tenantId === s.activeTenantId));
  const movements = useTenantMovements();

  if (invoices.length === 0) {
    return (
      <EmptyState
        tone="not-provided"
        compact
        title="No invoice packages yet"
        body="Invoice packages assemble from a movement's current evidence once its charges are ready for seller approval."
      />
    );
  }

  return (
    <div className="space-y-4">
      {invoices.map((inv) => (
        <InvoiceCard key={inv.id} invoice={inv} movement={movements.find((m) => m.id === inv.movementId)} />
      ))}
    </div>
  );
}

function InvoiceCard({ invoice, movement }: { invoice: Invoice; movement?: Movement }) {
  const issueInvoicePackage = useStore((s) => s.issueInvoicePackage);
  // named-approval framing: the button names the human who will sign
  const approver = useStore((s) => {
    const p = s.people.find((pp) => pp.id === s.sessionUserId);
    return p ? p.name.split(' ')[0] : ownerName(s.activeTenantId);
  });

  const st = INVOICE_STATE[invoice.status];
  const included = new Set(invoice.docVersions.map((v) => v.docId));
  const missing = movement ? movement.docs.filter((d) => !included.has(d.id)) : [];
  const readiness = movement ? docReadiness(movement) : undefined;
  const observed = movement ? paidTotal(movement) : 0;

  // CAP-10-4: delivered / evidenced / invoice-ready / issued / payment observed
  // are separate visible states — never collapsed into one "done".
  const ladder: { label: string; on: boolean }[] = [
    { label: 'delivered', on: movement?.status === 'Delivered' || movement?.status === 'Settled' },
    { label: 'evidenced', on: (movement?.docs.some((d) => d.status === 'verified') ?? false) },
    { label: 'invoice-ready', on: readiness?.ready ?? false },
    { label: 'issued', on: invoice.status === 'issued' },
    { label: 'payment observed', on: observed > 0 },
  ];

  return (
    <div className="rounded-panel border border-line-hairline bg-surface-1 p-4">
      {/* header — original-currency amount prominent */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Receipt className="h-4 w-4 text-text-3" />
          <span className="font-mono text-data text-text-1">{invoice.id}</span>
          <span className="text-caption text-text-3">{invoice.seller} → {invoice.buyer}</span>
          {movement && (
            <Link
              to={`/movements/${movement.id}`}
              className="flex items-center gap-1 rounded-chip border border-line-hairline px-2 py-0.5 text-caption text-text-2 transition-colors hover:border-line-strong hover:text-text-1"
            >
              {movement.id} <ArrowUpRight className="h-3 w-3" />
            </Link>
          )}
        </div>
        <div className="flex items-center gap-3">
          <StateLabel state={st.family} label={st.label} />
          <span className="font-mono text-data-lg text-text-1">
            {fmtMoney({ amount: invoice.amount, currency: invoice.currency })}
          </span>
        </div>
      </div>

      {/* state ladder */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {ladder.map((s, i) => (
          <span key={s.label} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-text-3">→</span>}
            <StateLabel state={s.on ? 'confirmed' : 'stale'} label={s.on ? s.label : `${s.label} · not yet`} />
          </span>
        ))}
      </div>

      {/* package preview */}
      {movement && (
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {/* charge lines — original currency, never converted */}
          <div className="rounded-card border border-line-hairline bg-surface-2/50 p-3">
            <div className="mb-2 text-micro uppercase text-text-3">Charge lines · original currency</div>
            <div className="space-y-1.5 text-small">
              <div className="flex items-center justify-between">
                <span className="text-text-2">Freight price</span>
                <span className="font-mono text-data text-text-1">{fmtMoney(movement.price)}</span>
              </div>
              {movement.cost && (
                <div className="flex items-center justify-between">
                  <span className="text-text-2">Cost</span>
                  <span className="font-mono text-data text-text-2">{fmtMoney(movement.cost)}</span>
                </div>
              )}
              {movement.margin && (
                <div className="flex items-center justify-between">
                  <span className="text-text-2">Margin</span>
                  <span className="font-mono text-data text-ok">{fmtMoney(movement.margin)}</span>
                </div>
              )}
            </div>
          </div>

          {/* manifest — exact document versions pinned into the package */}
          <div className="rounded-card border border-line-hairline bg-surface-2/50 p-3">
            <div className="mb-2 text-micro uppercase text-text-3">Package manifest · exact versions</div>
            <div className="space-y-1.5">
              {invoice.docVersions.map((v) => {
                const doc = movement.docs.find((d) => d.id === v.docId);
                return (
                  <div key={v.docId} className="flex items-center justify-between gap-2 text-small">
                    <span className="truncate text-text-2">{doc?.name ?? v.docId}</span>
                    <span className="shrink-0 rounded bg-teal-dim px-1.5 py-0.5 font-mono text-[11px] text-teal">{v.version}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* missing items + approval */}
          <div className="rounded-card border border-line-hairline bg-surface-2/50 p-3">
            <div className="mb-2 text-micro uppercase text-text-3">Missing / excluded items</div>
            {missing.length === 0 ? (
              <div className="text-caption text-text-3">None — every movement document is in the package.</div>
            ) : (
              <div className="space-y-1.5">
                {missing.map((d) => (
                  <div key={d.id} className="flex items-center justify-between gap-2 text-caption">
                    <span className="truncate text-text-2">{d.name}</span>
                    <StateLabel
                      state={d.truth === 'disputed' ? 'disputed' : d.status === 'verified' ? 'confirmed' : 'warning'}
                      label={d.truth === 'disputed' ? 'disputed · excluded' : `${d.status} · excluded`}
                    />
                  </div>
                ))}
                <div className="text-caption text-text-3">
                  Excluded items stay out of the package until verified or resolved.
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* approval / issued state */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {invoice.status === 'ready' ? (
          <>
            <button
              onClick={() => issueInvoicePackage(invoice.id)}
              className="rounded-chip bg-ember px-4 py-2 text-small font-medium text-canvas transition-colors hover:bg-ember-hi"
            >
              Approve & issue · {approver}
            </button>
            <span className="text-caption text-text-3">
              Named approval — recorded to the ledger with the exact package manifest.
            </span>
          </>
        ) : invoice.status === 'issued' ? (
          <span className="flex items-center gap-2 text-caption text-text-2">
            <StateLabel state="confirmed" label={`issued by ${invoice.issuedBy ?? '—'}`} at={invoice.issuedAt} />
            package manifest · {invoice.docVersions.length} document version{invoice.docVersions.length === 1 ? '' : 's'} pinned
          </span>
        ) : (
          <span className="text-caption text-text-3">
            Package assembles automatically as the movement's evidence reaches readiness.
          </span>
        )}
      </div>
    </div>
  );
}

// ---------- Disputes (SCR-15, WF-07) ----------

function DisputesTab() {
  const disputes = useStore((s) => s.disputes.filter((d) => d.tenantId === s.activeTenantId));

  if (disputes.length === 0) {
    return (
      <EmptyState
        tone="not-provided"
        compact
        title="No disputes on record"
        body="Nothing is contested in this tenant — a counterparty dispute opens here with its exact subject and original amount."
      />
    );
  }

  return (
    <div className="space-y-4">
      {disputes.map((d) => (
        <DisputeCard key={d.id} dispute={d} />
      ))}
    </div>
  );
}

function DisputeCard({ dispute }: { dispute: Dispute }) {
  const respondDispute = useStore((s) => s.respondDispute);
  const resolveDispute = useStore((s) => s.resolveDispute);
  const [draft, setDraft] = useState('');
  const [resolution, setResolution] = useState('');
  const st = DISPUTE_STATE[dispute.status];
  const resolved = dispute.status === 'resolved';

  return (
    <div className="rounded-panel border border-line-hairline bg-surface-1 p-4">
      {/* header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Scale className="h-4 w-4 text-dispute" />
          <span className="text-small text-text-1">{dispute.subject}</span>
          <span className="rounded-chip border border-line-hairline px-1.5 py-px text-micro uppercase text-text-3">
            {dispute.category}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {dispute.contestedAmount && (
            <span className="text-right">
              <span className="block font-mono text-data text-text-1">{fmtMoney(dispute.contestedAmount)}</span>
              <span className="block text-[10px] text-text-3">contested · original currency</span>
            </span>
          )}
          <StateLabel state={st.family} label={st.label} />
        </div>
      </div>
      <div className="mt-1.5 text-caption text-text-3">
        owner {dispute.owner}
        {dispute.dueAt && <> · response due {dispute.dueAt}</>} · opened {dispute.openedAt}
      </div>

      {/* assertion thread — append-only, attributed */}
      <div className="mt-3 space-y-2 border-l-2 border-line-hairline pl-3">
        {dispute.assertions.map((a, i) => (
          <div key={`${a.by}-${i}`}>
            <div className="text-caption">
              <span className="font-medium text-text-1">{a.by}</span>
              <span className="ml-2 font-mono text-[10px] text-text-3">{a.at}</span>
            </div>
            <p className="mt-0.5 text-caption text-text-2">{a.text}</p>
          </div>
        ))}
      </div>

      {/* resolution */}
      {dispute.resolution && (
        <div className="mt-3 rounded-card border border-ok/25 bg-ok/5 px-3 py-2">
          <div className="text-caption">
            <span className="font-medium text-ok">Resolution</span>
            <span className="ml-2 text-text-3">by {dispute.resolution.by} · {dispute.resolution.at}</span>
          </div>
          <p className="mt-0.5 text-caption text-text-2">{dispute.resolution.text}</p>
        </div>
      )}

      {/* respond / resolve */}
      {!resolved && (
        <div className="mt-3 space-y-2">
          <div className="flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Append a response — attributed to you, nothing is edited"
              className="min-w-0 flex-1 rounded-card border border-line-hairline bg-surface-2/60 px-3 py-2 text-small text-text-1 outline-none transition-colors placeholder:text-text-3 focus:border-teal/50"
            />
            <button
              disabled={!draft.trim()}
              onClick={() => { respondDispute(dispute.id, draft); setDraft(''); }}
              className="shrink-0 rounded-chip border border-ember/40 bg-ember-dim px-3 py-2 text-small font-medium text-ember transition-colors hover:border-ember disabled:cursor-not-allowed disabled:opacity-40"
            >
              Append response
            </button>
          </div>
          <div className="flex gap-2">
            <input
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              placeholder="Record a resolution — appended as a new entry, originals preserved"
              className="min-w-0 flex-1 rounded-card border border-line-hairline bg-surface-2/60 px-3 py-2 text-small text-text-1 outline-none transition-colors placeholder:text-text-3 focus:border-teal/50"
            />
            <button
              disabled={!resolution.trim()}
              onClick={() => { resolveDispute(dispute.id, resolution); setResolution(''); }}
              className="shrink-0 rounded-chip bg-ember px-3 py-2 text-small font-medium text-canvas transition-colors hover:bg-ember-hi disabled:cursor-not-allowed disabled:opacity-40"
            >
              Resolve
            </button>
          </div>
        </div>
      )}

      <div className="mt-3 text-[10px] text-text-3">
        originals preserved · corrections append — nothing in this thread is edited or deleted
      </div>
    </div>
  );
}

// ---------- Payment observations (CAP-21, WF-09) ----------

interface Observation {
  movement: Movement;
  event: MoneyEvent;
}

function PaymentsTab() {
  const movements = useTenantMovements();
  const canSettle = useStore((s) => s.can('settle'));
  const verifyPaymentObservation = useStore((s) => s.verifyPaymentObservation);
  const reconcilePaymentObservation = useStore((s) => s.reconcilePaymentObservation);

  const observations: Observation[] = movements.flatMap((m) =>
    m.moneyEvents.filter((e) => e.kind === 'payment').map((e) => ({ movement: m, event: e })),
  );

  // CAP-24-5: grouped by currency — totals only ever sum within one currency
  const groups = observations.reduce<Partial<Record<Currency, Observation[]>>>((acc, o) => {
    (acc[o.event.value.currency] ??= []).push(o);
    return acc;
  }, {});
  const currencies = (Object.keys(groups) as Currency[]).sort();

  return (
    <div className="space-y-4">
      {/* explainer — the observation boundary, stated plainly */}
      <div className="flex items-start gap-2.5 rounded-card border border-teal/20 bg-teal-dim/30 px-3 py-2.5">
        <Eye className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
        <p className="text-caption text-teal">
          Fraytline observes payments that happen outside the platform. It never moves funds.
          Observations enter as <span className="font-medium">reported</span>, then a named human
          verifies evidence and reconciles against the obligation.
        </p>
      </div>

      {observations.length === 0 ? (
        <EmptyState
          tone="not-provided"
          compact
          title="No payment observations yet"
          body="When a customer pays outside Fraytline — bank, mobile money, cash — record the observation from the movement's Money tab and it appears here."
        />
      ) : (
        currencies.map((c) => {
          const list = groups[c] ?? [];
          const total = list.reduce((sum, o) => sum + o.event.value.amount, 0);
          return (
            <div key={c} className="rounded-panel border border-line-hairline bg-surface-1">
              <div className="flex items-center justify-between border-b border-line-hairline bg-surface-2 px-4 py-2">
                <span className="text-micro uppercase text-text-3">
                  {c} · {list.length} observation{list.length === 1 ? '' : 's'}
                </span>
                <span className="font-mono text-data text-text-1">{fmtMoney({ amount: total, currency: c })} observed</span>
              </div>
              <div className="divide-y divide-line-hairline">
                {list.map(({ movement, event }) => {
                  const trust = event.trust ?? 'reported';
                  const t = TRUST_FAMILY[trust];
                  return (
                    <div key={event.id} className="flex flex-wrap items-center gap-3 px-4 py-2.5">
                      <Link
                        to={`/movements/${movement.id}`}
                        className="flex items-center gap-1 font-mono text-data text-text-2 transition-colors hover:text-text-1"
                      >
                        {movement.id} <ArrowUpRight className="h-3 w-3" />
                      </Link>
                      <span className="font-mono text-data text-text-1">{fmtMoney(event.value)}</span>
                      <span className="text-caption text-text-2">
                        {event.method ? PAYMENT_METHOD_LABEL[event.method] : '—'}
                        {event.reference && <span className="ml-1.5 font-mono text-[11px] text-text-3">ref {event.reference}</span>}
                      </span>
                      <StateLabel state={t.family} label={t.label} source={event.source} at={event.observedAt ?? event.updatedAt} />
                      <span className="ml-auto flex items-center gap-1.5">
                        {(trust === 'reported' || trust === 'mismatched') && (
                          <button
                            disabled={!canSettle}
                            onClick={() => verifyPaymentObservation(movement.id, event.id)}
                            title={canSettle ? 'Human-verify this external observation' : 'Verifying observations needs an Owner or Finance sign-in'}
                            className="rounded-chip border border-line-hairline px-2.5 py-1 text-caption text-text-2 transition-colors hover:border-ok/50 hover:text-ok disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            Mark verified
                          </button>
                        )}
                        {trust !== 'reconciled' && (
                          <button
                            disabled={!canSettle}
                            onClick={() => reconcilePaymentObservation(movement.id, event.id)}
                            title={canSettle ? 'Reconcile against the linked obligation' : 'Reconciling observations needs an Owner or Finance sign-in'}
                            className="rounded-chip border border-line-hairline px-2.5 py-1 text-caption text-text-2 transition-colors hover:border-ok/50 hover:text-ok disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            Mark reconciled
                          </button>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })
      )}

      {observations.length > 0 && !canSettle && (
        <div className="flex items-center gap-2 text-caption text-text-3">
          <Banknote className="h-3.5 w-3.5" />
          Verifying and reconciling observations needs an Owner or Finance sign-in.
        </div>
      )}
    </div>
  );
}
