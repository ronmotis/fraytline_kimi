// Current evidence readiness per movement (spec CAP-10 acceptance 3) — re-evaluated
// on every read from current state: pending/missing/expiring documents and disputed
// truth block invoice readiness; historical acceptance is never relied on.
import type { Movement } from '@/store';

export interface Readiness {
  ready: boolean;
  blockers: string[];
}

export function docReadiness(m: Movement): Readiness {
  const blockers: string[] = [];
  for (const d of m.docs) {
    if (d.status === 'missing') blockers.push(`${d.name} — missing`);
    else if (d.status === 'pending') blockers.push(`${d.name} — pending`);
    else if (d.status === 'expiring') blockers.push(`${d.name} — expires in ${d.expiresInHours ?? '?'}h`);
    if (d.truth === 'disputed') blockers.push(`${d.name} — disputed`);
  }
  return { ready: m.docs.length > 0 && blockers.length === 0, blockers };
}
