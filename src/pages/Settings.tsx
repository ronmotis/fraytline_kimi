// Administration workspace (spec SCR-02, CAP-01-4) — people & roles, tenant meta,
// reference data, and audit/export for the active tenant. Read-mostly demo surface:
// retention/offboarding and invites are labeled honestly as not yet wired.
import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ScrollText, UserPlus } from 'lucide-react';
import { useStore, useActiveTenant, useTenantMovements, useTenantFleet, ROLE_CAPS } from '@/store';
import type { Capability, Person } from '@/store';
import DataTable from '@/components/DataTable';
import type { Column } from '@/components/DataTable';
import EmptyState from '@/components/EmptyState';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

type AdminTab = 'people' | 'tenant' | 'reference' | 'audit';

const TAB_LABEL: Record<AdminTab, string> = {
  people: 'People & roles',
  tenant: 'Tenant',
  reference: 'Reference data',
  audit: 'Audit & export',
};

const CAP_LABEL: Record<Capability, string> = {
  approve: 'governance approvals',
  assign: 'dispatch assignment',
  bid: 'exchange bidding',
  settle: 'payment observations & settlement',
  admin: 'workspace administration',
  'audit.undo': 'ledger undo',
};

export default function Settings() {
  const tenant = useActiveTenant();
  const [tab, setTab] = useState<AdminTab>('people');
  const isAdmin = useStore((s) => s.can('admin'));

  return (
    <div>
      {/* header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="mb-5"
      >
        <h1 className="font-display text-h1 text-text-1">Administration</h1>
        <p className="mt-1 text-caption text-text-3">
          {tenant.name} · workspace, people, reference data and audit
          {!isAdmin && ' · view only — administration actions need an Owner sign-in'}
        </p>
      </motion.div>

      {/* tab bar — same idiom as Commercial */}
      <div className="mb-5 flex items-center gap-1 border-b border-line-hairline">
        {(Object.keys(TAB_LABEL) as AdminTab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'relative px-2.5 pb-2 pt-1.5 text-micro uppercase transition-colors duration-150',
              tab === t ? 'text-teal' : 'text-text-3 hover:text-text-2',
            )}
          >
            {TAB_LABEL[t]}
            {tab === t && (
              <motion.span
                layoutId="admin-tab-underline"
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
          {tab === 'people' && <PeopleTab isAdmin={isAdmin} />}
          {tab === 'tenant' && <TenantTab />}
          {tab === 'reference' && <ReferenceTab />}
          {tab === 'audit' && <AuditTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// ---------- People & roles (CAP-01-4: role/permission surface) ----------

function PeopleTab({ isAdmin }: { isAdmin: boolean }) {
  const people = useStore((s) => s.people.filter((p) => p.tenantId === s.activeTenantId));
  const pushToast = useStore((s) => s.pushToast);

  const columns: Column<Person>[] = [
    {
      key: 'name', label: 'Name', sortable: true, sortValue: (p) => p.name,
      render: (p) => <span className="text-text-1">{p.name}</span>,
    },
    {
      key: 'title', label: 'Title',
      render: (p) => <span className="text-caption text-text-3">{p.title ?? '—'}</span>,
    },
    {
      key: 'role', label: 'Role',
      render: (p) => (
        <span className="rounded-chip border border-line-hairline bg-surface-2 px-2 py-0.5 text-caption text-text-2">
          {p.role}
        </span>
      ),
    },
    {
      key: 'caps', label: 'Capabilities',
      render: (p) => (
        <span className="text-caption text-text-3">
          {p.role === 'Partner'
            ? 'external partner · no tenant capabilities'
            : ROLE_CAPS[p.role].length > 0
              ? ROLE_CAPS[p.role].map((c) => CAP_LABEL[c]).join(' · ')
              : 'no workspace capabilities'}
        </span>
      ),
    },
  ];

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-caption text-text-3">
          Roles map to capabilities — shown read-only here; capability checks gate every action.
        </p>
        <button
          onClick={() =>
            pushToast({
              title: 'Invites not wired in this demo',
              body: 'People are seeded; invitation & channel binding land with CAP-02 build-out',
              tone: 'ember',
            })
          }
          className="flex items-center gap-1 rounded-chip border border-ember/40 bg-ember-dim px-2.5 py-1.5 text-caption text-ember transition-colors hover:border-ember"
        >
          <UserPlus className="h-3.5 w-3.5" /> Invite person
        </button>
      </div>
      {!isAdmin && (
        <div className="mb-3 rounded-card border border-line-hairline bg-surface-2/50 px-3 py-2 text-caption text-text-3">
          View only — inviting people and changing roles need an Owner sign-in.
        </div>
      )}
      <DataTable columns={columns} rows={people} rowKey={(p) => p.id} />
    </div>
  );
}

// ---------- Tenant (CAP-01: workspace meta, plan/seat framing, retention/offboarding) ----------

function TenantTab() {
  const tenant = useActiveTenant();
  const meta = [
    { label: 'Workspace', value: tenant.name },
    { label: 'HQ', value: tenant.hq },
    { label: 'Branch', value: tenant.branch },
    { label: 'Scale', value: `${tenant.scale} · ${tenant.trucks} trucks` },
    { label: 'Home currency', value: tenant.currencies[0] },
    { label: 'Currencies in play', value: tenant.currencies.join(' · ') },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {meta.map((m) => (
          <div key={m.label} className="rounded-card border border-line-hairline bg-surface-1 p-3">
            <div className="text-micro uppercase text-text-3">{m.label}</div>
            <div className="mt-1 text-small text-text-1">{m.value}</div>
          </div>
        ))}
      </div>

      {/* plan / seat framing — payer/band-account vocabulary (CAP-12-5) */}
      <div className="rounded-card border border-line-hairline bg-surface-1 p-4">
        <div className="text-micro uppercase text-text-3">Plan & seats</div>
        <p className="mt-1.5 text-caption text-text-2">
          Named-user seats grant workspace access — seats never create movement allowance.
          Movement usage binds to the payer legal entity&rsquo;s band account at accepted award, one usage record per award.
        </p>
        <p className="mt-1 text-caption text-text-3">
          Demo tenant · payer = {tenant.name} · band-account detail not modeled in this prototype.
        </p>
      </div>

      {/* retention / offboarding — honest placeholders */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        <div className="rounded-card border border-dashed border-line-strong bg-surface-2/40 p-4">
          <div className="text-micro uppercase text-text-3">Retention & residency</div>
          <p className="mt-1.5 text-caption text-text-3">
            Not yet wired — retention policy, legal hold and data-residency configuration land with the CAP-01 build-out.
          </p>
        </div>
        <div className="rounded-card border border-dashed border-line-strong bg-surface-2/40 p-4">
          <div className="text-micro uppercase text-text-3">Export & offboarding</div>
          <p className="mt-1.5 text-caption text-text-3">
            Not yet wired — full tenant export (objects, events, evidence, open formats) and access revocation land with the CAP-01 build-out. Ledger CSV/JSON export is available under Audit & export.
          </p>
        </div>
      </div>
    </div>
  );
}

// ---------- Reference data (CAP-03 spirit: corridors, places, branches, currencies) ----------

function ReferenceTab() {
  const tenant = useActiveTenant();
  const movements = useTenantMovements();
  const fleet = useTenantFleet();

  const corridors = [...new Set(movements.map((m) => `${m.from}→${m.to}`))];
  const places = [...new Set(movements.flatMap((m) => [m.from, m.to]))].sort();
  const branches = [...new Set(fleet.map((v) => v.branch).filter((b): b is string => !!b))].sort();
  const currencies = [...new Set([
    ...tenant.currencies,
    ...movements.map((m) => m.price.currency),
    ...movements.flatMap((m) => m.moneyEvents.map((e) => e.value.currency)),
  ])];

  const groups = [
    { label: 'Corridors in use', hint: 'derived from current movements', items: corridors, mono: true },
    { label: 'Places', hint: 'origins & destinations on the board', items: places, mono: false },
    { label: 'Fleet branches', hint: 'from fleet units', items: branches, mono: false },
    { label: 'Currencies in use', hint: 'original currency is truth — never silently converted', items: currencies, mono: true },
  ];

  return (
    <div className="space-y-4">
      <p className="text-caption text-text-3">
        Reference data is derived read-only from live tenant data — import, versioning and duplicate resolution land with the CAP-03 build-out.
      </p>
      {groups.map((g) => (
        <div key={g.label} className="rounded-card border border-line-hairline bg-surface-1 p-4">
          <div className="flex items-baseline gap-2">
            <span className="text-micro uppercase text-text-3">{g.label}</span>
            <span className="text-[11px] text-text-3">· {g.hint}</span>
          </div>
          {g.items.length === 0 ? (
            <div className="mt-2 text-caption text-text-3">not provided</div>
          ) : (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <span
                  key={item}
                  className={cn(
                    'rounded-chip border border-line-hairline bg-surface-2 px-2 py-0.5 text-caption text-text-2',
                    g.mono && 'font-mono text-[11px]',
                  )}
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ---------- Audit & export (CAP-01-4: audit surface → links to the live ledger) ----------

function AuditTab() {
  const entries = useStore((s) => s.ledger.filter((e) => e.tenantId === s.activeTenantId));
  const latest = entries[0];

  return (
    <div className="space-y-4">
      <div className="rounded-card border border-line-hairline bg-surface-1 p-4">
        <div className="flex items-center gap-2">
          <ScrollText className="h-4 w-4 text-text-3" />
          <span className="text-small text-text-1">Ledger & export are in Audit</span>
        </div>
        <p className="mt-1.5 text-caption text-text-2">
          Every action in this workspace — auto, approved, escalated, undone — is written to the append-only ledger
          with actor, verdict and reasoning. The full ledger table and CSV/JSON export live in the Audit surface.
        </p>
        <p className="mt-1 text-caption text-text-3">
          {entries.length} entries for this tenant{latest ? ` · latest: ${latest.action} (${latest.time})` : ''}
        </p>
        <Link
          to="/audit"
          className="mt-3 inline-flex items-center gap-1 rounded-chip border border-ember/40 bg-ember-dim px-2.5 py-1.5 text-caption text-ember transition-colors hover:border-ember"
        >
          Open Audit <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {entries.length === 0 && (
        <EmptyState
          tone="not-provided"
          compact
          body="No ledger entries for this tenant yet — actions land here as the workspace is used."
        />
      )}
    </div>
  );
}
