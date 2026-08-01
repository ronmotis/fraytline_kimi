// Claim-by-claim eligibility for a proposed lane/load (spec CAP-02-9, WF-02 step 5).
// Eligibility is derived from the carrier's CURRENT claims per named requirement —
// never one universal badge. Re-evaluated on every read, like readiness.
import type { CarrierPassport } from '@/store';

export type EligibilityOutcome = 'satisfied' | 'missing' | 'expired' | 'provisional' | 'disputed';

export interface EligibilityResult {
  requirement: string;
  outcome: EligibilityOutcome;
  /** CAP-02-9 explain-block voice — the exact reason for the outcome */
  reason: string;
}

/** Named requirements per flagship lane — hardcoded for the demo (a policy pack in the real OS). */
export const LANE_REQUIREMENTS: Record<string, { lane: string; requirements: string[] }> = {
  meridian: {
    lane: 'Mombasa→Kigali',
    requirements: ['Operating licence', 'COMESA insurance', 'EAC transit bond'],
  },
  savannah: {
    lane: 'Tema→Accra',
    requirements: ['Operating licence', 'Goods-in-transit insurance', 'Roadworthy certificate'],
  },
};

export function claimEligibility(passport: CarrierPassport, requirementNames: string[]): EligibilityResult[] {
  return requirementNames.map((requirement) => {
    const claim = passport.claims.find((c) => c.name.toLowerCase() === requirement.toLowerCase());
    if (!claim) {
      return { requirement, outcome: 'missing', reason: 'no claim on record — evidence never requested' };
    }
    switch (claim.status) {
      case 'verified':
        return {
          requirement, outcome: 'satisfied',
          reason: claim.expiresInDays !== undefined
            ? `verified · ${claim.source ?? 'source not provided'} · expires in ${claim.expiresInDays}d`
            : `verified · ${claim.source ?? 'source not provided'}`,
        };
      case 'provisional':
        return {
          requirement, outcome: 'provisional',
          reason: `provisional · attested by ${claim.attestor ?? 'unnamed attestor'} · auto-expires${claim.expiresInDays !== undefined ? ` in ${claim.expiresInDays}d` : ''} — not Fraytline-verified`,
        };
      case 'expired':
        return { requirement, outcome: 'expired', reason: `expired · last verified state lapsed — original claim preserved` };
      case 'disputed':
        return { requirement, outcome: 'disputed', reason: 'disputed — contested by counterparty, correction path open' };
      case 'failed':
        return { requirement, outcome: 'missing', reason: `verification failed${claim.note ? ` — ${claim.note}` : ''}` };
      case 'pending':
        return { requirement, outcome: 'missing', reason: 'verification in review — not yet satisfied' };
      default: // unverified_interest
        return { requirement, outcome: 'missing', reason: 'unverified interest — self-registered, never awardable' };
    }
  });
}
