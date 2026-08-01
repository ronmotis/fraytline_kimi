// Truth/state grammar maps (spec UX-12, DATA-09) — kept in a plain module so the
// StateLabel component file stays component-only (react-refresh). Color NEVER
// carries meaning alone: every state is icon + text label.
import type { LucideIcon } from 'lucide-react';
import {
  AlertTriangle, Ban, BadgeCheck, History, MessageSquare, Scale, Sparkles,
} from 'lucide-react';
import type { FactTruth, PaymentTrust, ClaimStatus } from '@/store';

export type StateFamily =
  | 'confirmed' // verified/current/ready — restrained positive
  | 'reported'  // reported/in review — informational, never styled as confirmed
  | 'stale'     // stale/unavailable — muted, last-known time
  | 'warning'   // warning/obligation — amber, deadline or required fact
  | 'denied'    // denied/expired/revoked — blocking outcomes only
  | 'disputed'  // disputed/mismatched — distinct purple
  | 'inferred'; // inferred/recommended — teal recommendation, never fact-like

export const STATE_CONF: Record<StateFamily, { icon: LucideIcon; cls: string; defaultLabel: string }> = {
  confirmed: { icon: BadgeCheck, cls: 'text-ok border-ok/30 bg-ok/10', defaultLabel: 'confirmed' },
  reported: { icon: MessageSquare, cls: 'text-teal border-teal/30 bg-teal-dim', defaultLabel: 'reported' },
  stale: { icon: History, cls: 'text-text-3 border-line-strong bg-surface-2', defaultLabel: 'stale' },
  warning: { icon: AlertTriangle, cls: 'text-warn border-warn/30 bg-warn/10', defaultLabel: 'warning' },
  denied: { icon: Ban, cls: 'text-danger border-danger/40 bg-danger/10', defaultLabel: 'denied' },
  disputed: { icon: Scale, cls: 'text-dispute border-dispute/40 bg-dispute/10', defaultLabel: 'disputed' },
  inferred: { icon: Sparkles, cls: 'text-teal border-dashed border-teal/40 bg-transparent', defaultLabel: 'inferred' },
};

/** Store fact-truth values (types.ts) → state families. */
export const TRUTH_FAMILY: Record<FactTruth, StateFamily> = {
  verified: 'confirmed',
  reported: 'reported',
  disputed: 'disputed',
  stale: 'stale',
  inferred: 'inferred',
};

/** Payment-observation trust states (CAP-21) → state families + display labels. */
export const TRUST_FAMILY: Record<PaymentTrust, { family: StateFamily; label: string }> = {
  reported: { family: 'reported', label: 'reported' },
  verified: { family: 'confirmed', label: 'verified' },
  mismatched: { family: 'disputed', label: 'mismatched' },
  disputed: { family: 'disputed', label: 'disputed' },
  reconciled: { family: 'confirmed', label: 'reconciled' },
};

/**
 * Passport claim states (CAP-02) → state families + display labels.
 * unverified_interest stays muted and is labeled exactly "unverified interest" —
 * it must never render as verified/awardable. Provisional stays visibly provisional.
 */
export const CLAIM_STATE: Record<ClaimStatus, { family: StateFamily; label: string }> = {
  unverified_interest: { family: 'stale', label: 'unverified interest' },
  pending: { family: 'reported', label: 'verification pending' },
  verified: { family: 'confirmed', label: 'verified' },
  provisional: { family: 'warning', label: 'provisional' },
  expired: { family: 'denied', label: 'expired' },
  failed: { family: 'denied', label: 'verification failed' },
  disputed: { family: 'disputed', label: 'disputed' },
};
