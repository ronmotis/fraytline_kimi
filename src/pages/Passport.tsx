// Passport center (spec SCR-03, CAP-02, WF-02) — passports of carriers the active
// tenant works with. Verification is demand-led and claim-specific; eligibility is
// re-evaluated claim-by-claim on every render — never one universal badge.
import { useState } from 'react';
import { motion } from 'framer-motion';
import { IdCard, RotateCcw, ShieldQuestion } from 'lucide-react';
import { useStore, useActiveTenant, useTenantPassports } from '@/store';
import type { CarrierPassport, PassportClaim } from '@/store';
import EmptyState from '@/components/EmptyState';
import ExplanationCard from '@/components/ExplanationCard';
import StateLabel from '@/components/StateLabel';
import { CLAIM_STATE } from '@/components/stateGrammar';
import type { StateFamily } from '@/components/stateGrammar';
import { claimEligibility, LANE_REQUIREMENTS } from '@/lib/eligibility';
import type { EligibilityOutcome } from '@/lib/eligibility';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const OUTCOME_STATE: Record<EligibilityOutcome, { family: StateFamily; label: string }> = {
  satisfied: { family: 'confirmed', label: 'satisfied' },
  missing: { family: 'stale', label: 'missing' },
  expired: { family: 'denied', label: 'expired' },
  provisional: { family: 'warning', label: 'provisional' },
  disputed: { family: 'disputed', label: 'disputed' },
};

export default function Passport() {
  const tenant = useActiveTenant();
  const passports = useTenantPassports();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = passports.find((p) => p.id === selectedId);

  const allClaims = passports.flatMap((p) => p.claims);
  const kpis = [
    { label: 'Carriers on record', value: passports.length, cls: 'text-text-1' },
    { label: 'Verified claims', value: allClaims.filter((c) => c.status === 'verified').length, cls: 'text-ok' },
    {
      label: 'Provisional', value: allClaims.filter((c) => c.status === 'provisional').length,
      cls: allClaims.some((c) => c.status === 'provisional') ? 'text-warn' : 'text-text-1',
    },
    {
      label: 'Needs attention',
      value: allClaims.filter((c) => c.status === 'expired' || c.status === 'failed' || c.status === 'disputed').length,
      cls: allClaims.some((c) => c.status === 'expired' || c.status === 'failed' || c.status === 'disputed') ? 'text-danger' : 'text-text-1',
    },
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
        <h1 className="font-display text-h1 text-text-1">Passports</h1>
        <p className="mt-1 text-caption text-text-3">
          {tenant.name} · carrier passports are free for carriers · verification is demand-led and claim-specific — unverified interest is never awardable
        </p>
      </motion.div>

      {passports.length === 0 ? (
        <EmptyState
          icon={IdCard}
          tone="not-provided"
          body="No carrier passports in this tenant yet — passports appear once you work with a carrier or one registers interest."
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

          {/* passport cards + detail panel */}
          <div className="flex items-start gap-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: 0.1, ease: EASE }}
              className="min-w-0 flex-1 space-y-3"
            >
              {passports.map((p) => (
                <PassportCard
                  key={p.id}
                  passport={p}
                  selected={selected?.id === p.id}
                  onSelect={() => setSelectedId(p.id)}
                />
              ))}
            </motion.div>

            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24, ease: EASE }}
                className="w-[380px] shrink-0 rounded-panel border border-line-hairline bg-surface-1 p-4"
              >
                <PassportDetail passport={selected} tenantId={tenant.id} />
              </motion.div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

// ---------- passport card ----------

function PassportCard({
  passport, selected, onSelect,
}: {
  passport: CarrierPassport;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        'w-full rounded-panel border bg-surface-1 p-4 text-left transition-colors',
        selected ? 'border-ember/50' : 'border-line-hairline hover:border-line-strong',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-body font-medium text-text-1">{passport.carrier}</span>
        <span className="text-caption text-text-3">{passport.capacitySummary}</span>
      </div>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {passport.lanes.map((lane) => (
          <span key={lane} className="rounded-chip border border-line-hairline bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-text-2">
            {lane}
          </span>
        ))}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {passport.claims.map((c) => {
          const cs = CLAIM_STATE[c.status];
          return <StateLabel key={c.id} state={cs.family} label={cs.label} />;
        })}
      </div>
      {passport.overallNote && (
        <div className="mt-2.5 border-t border-line-hairline pt-2 text-caption text-text-3">{passport.overallNote}</div>
      )}
    </button>
  );
}

// ---------- detail: claims, eligibility, correction path ----------

function PassportDetail({ passport, tenantId }: { passport: CarrierPassport; tenantId: string }) {
  const requestClaimVerification = useStore((s) => s.requestClaimVerification);
  const appealClaim = useStore((s) => s.appealClaim);
  const laneReq = LANE_REQUIREMENTS[tenantId] ?? LANE_REQUIREMENTS.meridian;
  const eligibility = claimEligibility(passport, laneReq.requirements);
  const satisfied = eligibility.filter((e) => e.outcome === 'satisfied').length;
  const blockers = eligibility.filter((e) => e.outcome !== 'satisfied');

  return (
    <div>
      <div className="mb-1 text-body font-medium text-text-1">{passport.carrier}</div>
      <div className="mb-3 text-caption text-text-3">{passport.lanes.join(' · ')}</div>

      {/* claim table — status, source · time, expiry, attestor */}
      <div className="mb-1 text-micro uppercase text-text-3">Claims</div>
      <div className="mb-4 space-y-1.5">
        {passport.claims.map((c) => (
          <ClaimRow
            key={c.id}
            claim={c}
            onRequestVerification={() => requestClaimVerification(passport.id, c.id)}
            onAppeal={() => appealClaim(passport.id, c.id)}
          />
        ))}
      </div>

      {/* eligibility check — claim-by-claim for the flagship lane (WF-02 step 5) */}
      <div className="mb-1 text-micro uppercase text-text-3">Eligibility check · {laneReq.lane}</div>
      <div className="mb-3 space-y-1.5">
        {eligibility.map((e) => {
          const os = OUTCOME_STATE[e.outcome];
          return (
            <div
              key={e.requirement}
              className="rounded-card border border-line-hairline bg-surface-2/50 px-2.5 py-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-caption text-text-1">{e.requirement}</span>
                <StateLabel state={os.family} label={os.label} />
              </div>
              <div className="mt-1 text-[11px] text-text-3">{e.reason}</div>
            </div>
          );
        })}
      </div>

      <ExplanationCard
        origin="rule"
        title={
          blockers.length === 0
            ? `Currently eligible for ${laneReq.lane} — every named requirement is satisfied by a current verified claim.`
            : `Not currently eligible for ${laneReq.lane} — ${satisfied} of ${eligibility.length} requirements satisfied. Eligibility re-evaluates current claims, not historical acceptance.`
        }
        facts={[
          'Checked claim-by-claim against the lane requirement set — never one universal badge (CAP-02-9)',
          'Provisional attestation is time-boxed and never counts as Fraytline-verified',
        ]}
        missing={blockers.map((b) => `${b.requirement} — ${b.outcome}`)}
        freshness="evaluated on open · current claim versions"
      />
    </div>
  );
}

function ClaimRow({
  claim, onRequestVerification, onAppeal,
}: {
  claim: PassportClaim;
  onRequestVerification: () => void;
  onAppeal: () => void;
}) {
  const cs = CLAIM_STATE[claim.status];
  const canRequest = claim.status === 'unverified_interest' || claim.status === 'expired';
  const canAppeal = claim.status === 'disputed' || claim.status === 'failed';
  return (
    <div className="rounded-card border border-line-hairline bg-surface-2/50 px-2.5 py-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-caption text-text-1">{claim.name}</span>
        <StateLabel state={cs.family} label={cs.label} source={claim.source} at={claim.updatedAt} />
      </div>
      {claim.status === 'provisional' && claim.attestor && (
        <div className="mt-1 text-[11px] text-warn">
          attested by {claim.attestor}{claim.expiresInDays !== undefined ? ` · auto-expires in ${claim.expiresInDays}d` : ''} — never silently verified
        </div>
      )}
      {claim.status === 'verified' && claim.expiresInDays !== undefined && claim.expiresInDays <= 30 && (
        <div className="mt-1">
          <StateLabel state="warning" label={`expires in ${claim.expiresInDays}d`} />
        </div>
      )}
      {claim.note && <div className="mt-1 text-[11px] text-text-3">{claim.note}</div>}
      {(canRequest || canAppeal) && (
        <div className="mt-1.5 flex gap-1.5">
          {canRequest && (
            <button
              onClick={onRequestVerification}
              className="flex items-center gap-1 rounded-chip border border-ember/40 bg-ember-dim px-2 py-1 text-caption text-ember transition-colors hover:border-ember"
            >
              <ShieldQuestion className="h-3 w-3" /> Request verification
            </button>
          )}
          {canAppeal && (
            <button
              onClick={onAppeal}
              className="flex items-center gap-1 rounded-chip border border-line-strong px-2 py-1 text-caption text-text-2 transition-colors hover:border-line-strong hover:text-text-1"
            >
              <RotateCcw className="h-3 w-3" /> Correct / appeal
            </button>
          )}
        </div>
      )}
    </div>
  );
}
