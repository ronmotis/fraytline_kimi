// Fleet management — what each tenant type needs to run its book.
// Multinational (Meridian): branch, cross-border compliance (COMESA / permits), USD cost/km.
// Local (Savannah): roadworthy, service windows, GHS cost/km — no border paperwork.
import { motion } from 'framer-motion';
import { MapPin, Wrench, CircleCheck, TriangleAlert, CircleX } from 'lucide-react';
import { useStore, useActiveTenant, fmtMoney } from '@/store';
import type { FleetUnit } from '@/store';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const STATUS_LABEL: Record<FleetUnit['status'], { label: string; cls: string }> = {
  'en-route': { label: 'en route', cls: 'bg-teal-dim text-teal border-teal/30' },
  available: { label: 'available', cls: 'bg-ok/10 text-ok border-ok/30' },
  'service-due': { label: 'service due', cls: 'bg-warn/10 text-warn border-warn/40' },
  yard: { label: 'in yard', cls: 'bg-surface-3 text-text-2 border-line-hairline' },
};

function ComplianceChip({ c }: { c: NonNullable<FleetUnit['compliance']>[number] }) {
  return (
    <span
      title={`${c.name} · ${c.detail}`}
      className={cn(
        'inline-flex items-center gap-1 rounded-chip border px-1.5 py-0.5 text-[10px]',
        c.status === 'ok' && 'border-ok/30 bg-ok/10 text-ok',
        c.status === 'due' && 'border-warn/40 bg-warn/10 text-warn',
        c.status === 'expired' && 'border-danger/40 bg-danger/10 text-danger',
      )}
    >
      {c.status === 'ok' && <CircleCheck className="h-3 w-3" />}
      {c.status === 'due' && <TriangleAlert className="h-3 w-3" />}
      {c.status === 'expired' && <CircleX className="h-3 w-3" />}
      {c.name}
    </span>
  );
}

export default function FleetBoard() {
  const tenant = useActiveTenant();
  const fleet = useStore((s) => s.fleet.filter((v) => v.tenantId === s.activeTenantId));
  const drivers = useStore((s) => s.drivers.filter((d) => d.tenantId === s.activeTenantId));
  const movements = useStore((s) => s.movements.filter((m) => m.tenantId === s.activeTenantId));
  const canAssign = useStore((s) => s.can('assign'));
  const scheduleService = useStore((s) => s.scheduleService);
  const completeService = useStore((s) => s.completeService);

  const isMulti = tenant.scale === 'multinational';
  const driverOf = (v: FleetUnit) => drivers.find((d) => d.id === v.driverId);
  const activeJob = (v: FleetUnit) => movements.find((m) => m.vehiclePlate === v.plate && m.status !== 'Settled' && m.status !== 'Delivered');

  const available = fleet.filter((v) => v.status === 'available').length;
  const avgUtil = fleet.length ? Math.round(fleet.reduce((a, v) => a + (v.weekUtilPct ?? 30), 0) / fleet.length) : 0;

  return (
    <div>
      {/* fleet pulse — what this tenant type cares about */}
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: 'Units', value: String(fleet.length) },
          { label: 'Available now', value: String(available) },
          { label: 'Avg utilization · week', value: `${avgUtil}%` },
          isMulti
            ? { label: 'Branches', value: String(new Set(fleet.map((v) => v.branch)).size) }
            : { label: 'Roadworthy issues', value: String(fleet.filter((v) => v.compliance?.some((c) => c.status !== 'ok')).length) },
        ].map((k) => (
          <div key={k.label} className="rounded-card border border-line-hairline bg-surface-1 p-4">
            <div className="text-micro uppercase tracking-[0.12em] text-text-3">{k.label}</div>
            <div className="mt-1.5 font-mono text-data-lg text-text-1">{k.value}</div>
          </div>
        ))}
      </div>

      <p className="mb-3 text-caption text-text-3">
        {isMulti
          ? `${tenant.name} runs cross-border — each unit tracks its branch, EAC compliance and USD cost/km.`
          : `${tenant.name} runs local — each unit tracks roadworthy, service windows and GHS cost/km.`}
      </p>

      {/* unit rows */}
      <div className="overflow-hidden rounded-panel border border-line-hairline bg-surface-1">
        <div className="hidden grid-cols-[120px_1fr_130px_1.2fr_110px_110px_150px] items-center gap-3 border-b border-line-hairline px-4 py-2.5 text-micro uppercase tracking-wide text-text-3 lg:grid">
          <span>Unit</span>
          <span>Driver · location</span>
          <span>{isMulti ? 'Branch' : 'Base'}</span>
          <span>{isMulti ? 'Compliance' : 'Certificates'}</span>
          <span>Util · week</span>
          <span>Cost/km</span>
          <span className="text-right">Actions</span>
        </div>
        <div className="divide-y divide-line-hairline">
          {fleet.map((v, i) => {
            const d = driverOf(v);
            const job = activeJob(v);
            const st = STATUS_LABEL[v.status];
            const util = v.weekUtilPct ?? 30;
            return (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3, ease: EASE }}
                className="grid grid-cols-2 items-center gap-3 px-4 py-3 lg:grid-cols-[120px_1fr_130px_1.2fr_110px_110px_150px]"
              >
                {/* unit */}
                <div>
                  <div className="font-mono text-data text-text-1">{v.plate}</div>
                  <div className="text-caption text-text-3">{v.model}</div>
                  <span className={cn('mt-1 inline-block rounded-chip border px-1.5 py-px text-[10px]', st.cls)}>
                    {st.label}{v.serviceDueDays !== undefined ? ` ${v.serviceDueDays}d` : ''}
                  </span>
                </div>
                {/* driver · location */}
                <div className="min-w-0">
                  <div className="truncate text-small text-text-1">{d?.name ?? 'no driver'}</div>
                  <div className="flex items-center gap-1 truncate text-caption text-text-3">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {v.location}{job ? ` · ${job.id}` : ''}
                  </div>
                </div>
                {/* branch */}
                <div className="text-small text-text-2">{v.branch ?? '—'}</div>
                {/* compliance */}
                <div className="flex flex-wrap gap-1">
                  {v.compliance?.map((c) => <ComplianceChip key={c.name} c={c} />) ?? <span className="text-caption text-text-3">—</span>}
                </div>
                {/* util */}
                <div>
                  <div className="h-1 w-16 rounded-full bg-surface-3">
                    <div className="h-full rounded-full bg-teal" style={{ width: `${util}%` }} />
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-text-3">{util}%</div>
                </div>
                {/* cost/km */}
                <div className="font-mono text-data text-text-2">{v.costPerKm ? fmtMoney(v.costPerKm) : '—'}</div>
                {/* actions */}
                <div className="flex justify-end gap-1.5">
                  {v.status === 'service-due' ? (
                    <button
                      onClick={() => completeService(v.id)}
                      disabled={!canAssign}
                      title={canAssign ? 'Mark service complete — unit back available' : 'Owner / Dispatcher only'}
                      className="flex items-center gap-1 rounded-chip border border-ok/40 bg-ok/10 px-2 py-1 text-caption text-ok transition-colors hover:bg-ok/20 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <CircleCheck className="h-3 w-3" /> Complete
                    </button>
                  ) : (
                    <button
                      onClick={() => scheduleService(v.id)}
                      disabled={!canAssign || v.status === 'en-route'}
                      title={!canAssign ? 'Owner / Dispatcher only' : v.status === 'en-route' ? 'Unit is on a job' : 'Send to workshop in 3 days'}
                      className="flex items-center gap-1 rounded-chip border border-line-strong px-2 py-1 text-caption text-text-2 transition-colors hover:text-text-1 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Wrench className="h-3 w-3" /> Service
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
