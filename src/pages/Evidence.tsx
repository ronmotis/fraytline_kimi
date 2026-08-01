// Evidence & Documents workspace (spec SCR-13, CAP-10, WF-06) — cross-movement
// readiness for the active tenant. Readiness is re-evaluated from current state on
// every render; nothing here relies on historical acceptance.
import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import { ArrowUpRight, Scale } from 'lucide-react';
import { useActiveTenant, useTenantMovements } from '@/store';
import type { Doc, Movement } from '@/store';
import DataTable from '@/components/DataTable';
import type { Column } from '@/components/DataTable';
import DocChip from '@/components/DocChip';
import EmptyState from '@/components/EmptyState';
import ExplanationCard from '@/components/ExplanationCard';
import StateLabel from '@/components/StateLabel';
import { TRUTH_FAMILY } from '@/components/stateGrammar';
import { docReadiness } from '@/lib/readiness';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

interface ReqRow {
  key: string;
  movement: Movement;
  doc: Doc;
}

export default function Evidence() {
  const tenant = useActiveTenant();
  const movements = useTenantMovements();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = movements.find((m) => m.id === selectedId);

  const allVerified = movements.filter((m) => m.docs.length > 0 && m.docs.every((d) => d.status === 'verified'));
  const withMissing = movements.filter((m) => m.docs.some((d) => d.status === 'missing' || d.status === 'pending'));
  const withDisputed = movements.filter((m) => m.docs.some((d) => d.truth === 'disputed'));
  const invoiceReady = movements.filter((m) => docReadiness(m).ready);
  const disputedDocs = movements.flatMap((m) =>
    m.docs.filter((d) => d.truth === 'disputed').map((d) => ({ movement: m, doc: d })),
  );

  const rows: ReqRow[] = movements.flatMap((m) =>
    m.docs.map((doc) => ({ key: `${m.id}:${doc.id}`, movement: m, doc })),
  );

  const columns: Column<ReqRow>[] = [
    {
      key: 'movement', label: 'Movement', sortable: true, sortValue: (r) => r.movement.id,
      render: (r) => (
        <span>
          <span className="font-mono text-data text-text-2">{r.movement.id}</span>
          <span className="ml-2 text-caption text-text-3">{r.movement.from} → {r.movement.to}</span>
        </span>
      ),
    },
    {
      key: 'doc', label: 'Document',
      render: (r) => (
        <span onClick={(e) => e.stopPropagation()}>
          <DocChip doc={r.doc} />
        </span>
      ),
    },
    {
      key: 'truth', label: 'Truth · source · time',
      render: (r) =>
        r.doc.truth ? (
          <StateLabel state={TRUTH_FAMILY[r.doc.truth]} source={r.doc.source} at={r.doc.observedAt ?? r.doc.updatedAt} />
        ) : (
          <span className="text-caption text-text-3">not provided</span>
        ),
    },
    {
      key: 'expiry', label: 'Expiry',
      render: (r) =>
        r.doc.expiresInHours !== undefined ? (
          <StateLabel state="warning" label={`expires in ${r.doc.expiresInHours}h`} />
        ) : (
          <span className="text-caption text-text-3">—</span>
        ),
    },
    {
      key: 'readiness', label: 'Current readiness',
      render: (r) => {
        const rd = docReadiness(r.movement);
        return rd.ready ? (
          <StateLabel state="confirmed" label="invoice-ready" />
        ) : (
          <StateLabel state="warning" label={`blocked · ${rd.blockers.length} item${rd.blockers.length === 1 ? '' : 's'}`} />
        );
      },
    },
  ];

  const kpis = [
    { label: 'All docs verified', value: allVerified.length, cls: 'text-ok' },
    { label: 'Missing or pending', value: withMissing.length, cls: withMissing.length > 0 ? 'text-warn' : 'text-text-1' },
    { label: 'Disputed evidence', value: withDisputed.length, cls: withDisputed.length > 0 ? 'text-dispute' : 'text-text-1' },
    { label: 'Invoice-ready now', value: invoiceReady.length, cls: 'text-ember' },
  ];

  return (
    <div>
      {/* header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="mb-6"
      >
        <h1 className="font-display text-h1 text-text-1">Evidence & Documents</h1>
        <p className="mt-1 text-caption text-text-3">
          {tenant.name} · cross-movement readiness · re-evaluated from current requirements, expiry and disputes
        </p>
      </motion.div>

      {movements.length === 0 ? (
        <EmptyState
          tone="not-provided"
          body="No movements in this tenant yet — evidence requirements appear once work is on the board."
        />
      ) : (
        <>
          {/* KPI strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05, ease: EASE }}
            className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4"
          >
            {kpis.map((k) => (
              <div key={k.label} className="rounded-card border border-line-hairline bg-surface-1 p-3">
                <div className="text-micro uppercase text-text-3">{k.label}</div>
                <div className={cn('mt-1 font-mono text-data-lg', k.cls)}>{k.value}</div>
              </div>
            ))}
          </motion.div>

          {/* disputed evidence strip */}
          <div className="mb-5">
            {disputedDocs.length === 0 ? (
              <EmptyState
                tone="not-provided"
                compact
                title="No disputed documents"
                body="No evidence in this tenant is currently contested — counterparty disputes land here and in Commercial → Disputes."
              />
            ) : (
              <div className="flex flex-wrap items-center gap-1.5 rounded-card border border-dispute/25 bg-dispute/5 px-3 py-2">
                <Scale className="h-3.5 w-3.5 text-dispute" />
                <span className="text-caption text-text-2">Contested now:</span>
                {disputedDocs.map(({ movement, doc }) => (
                  <button
                    key={`${movement.id}:${doc.id}`}
                    onClick={() => setSelectedId(movement.id)}
                    className="rounded-chip border border-dispute/40 bg-dispute/10 px-2 py-0.5 text-caption text-dispute transition-colors hover:bg-dispute/20"
                  >
                    {movement.id} · {doc.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* requirements table + drilldown */}
          <div className="flex items-start gap-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: 0.1, ease: EASE }}
              className="min-w-0 flex-1"
            >
              <DataTable
                columns={columns}
                rows={rows}
                rowKey={(r) => r.key}
                onRowClick={(r) => setSelectedId(r.movement.id)}
                selectedKey={selected ? rows.find((r) => r.movement.id === selected.id)?.key : undefined}
              />
            </motion.div>

            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24, ease: EASE }}
                className="w-[340px] shrink-0 rounded-panel border border-line-hairline bg-surface-1 p-4"
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-data text-text-1">{selected.id}</span>
                    <span className="ml-2 text-caption text-text-3">{selected.from} → {selected.to}</span>
                  </div>
                  <Link
                    to={`/movements/${selected.id}`}
                    className="flex items-center gap-1 rounded-chip border border-line-hairline px-2 py-1 text-caption text-text-2 transition-colors hover:border-line-strong hover:text-text-1"
                  >
                    Open <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
                <div className="mb-3 text-caption text-text-3">{selected.customer} · {selected.cargo}</div>

                <div className="mb-3 space-y-1.5">
                  {selected.docs.map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between gap-2 rounded-card border border-line-hairline bg-surface-2/50 px-2.5 py-1.5"
                    >
                      <DocChip doc={d} />
                      {d.truth && (
                        <StateLabel state={TRUTH_FAMILY[d.truth]} source={d.source} at={d.observedAt ?? d.updatedAt} />
                      )}
                    </div>
                  ))}
                </div>

                <ReadinessExplanation movement={selected} />
              </motion.div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

/** Explain-block (UX-10/25 voice): what readiness decided, on what facts, what's missing. */
function ReadinessExplanation({ movement }: { movement: Movement }) {
  const rd = docReadiness(movement);
  const verified = movement.docs.filter((d) => d.status === 'verified').length;
  return (
    <ExplanationCard
      origin="rule"
      title={
        rd.ready
          ? 'Currently invoice-ready — every required document is verified and uncontested.'
          : 'Not currently invoice-ready — readiness re-evaluates the live document set, not historical acceptance.'
      }
      facts={[
        `${verified} of ${movement.docs.length} documents verified`,
        'Re-evaluated now against expiry, disputes and supersession (CAP-10)',
      ]}
      missing={rd.blockers}
      freshness="evaluated on open · current requirements"
    />
  );
}
