import type { LucideIcon } from 'lucide-react';
import { CloudOff, Eye, History, Lock, MinusCircle, PackageOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Empty/unknown vocabulary (spec UX-24) — the six sanctioned terms, never bare "no data". */
export type EmptyTone =
  | 'not-provided'
  | 'not-authorized'
  | 'unavailable'
  | 'stale'
  | 'not-applicable'
  | 'needs-review';

const EMPTY_TONE_CONF: Record<EmptyTone, { icon: LucideIcon; title: string; body: string }> = {
  'not-provided': { icon: PackageOpen, title: 'Not provided', body: 'The source did not supply this fact.' },
  'not-authorized': { icon: Lock, title: 'Not authorized', body: 'There is nothing to show in this view.' },
  'unavailable': { icon: CloudOff, title: 'Unavailable', body: 'The provider or data is currently unavailable.' },
  'stale': { icon: History, title: 'Stale', body: 'A last-known fact exists but no longer meets the freshness policy.' },
  'not-applicable': { icon: MinusCircle, title: 'Not applicable', body: 'The governing requirement does not apply here.' },
  'needs-review': { icon: Eye, title: 'Needs review', body: 'The system cannot decide safely from the current evidence.' },
};

/**
 * Never a dead end (design.md §9.15): numeral/icon, one sentence, teach/do action.
 * `tone` supplies the UX-24 wording (overridable via title/body); `compact` drops
 * the hero padding/backdrop for inline use inside tabs and cards.
 */
export default function EmptyState({
  icon,
  tone,
  title,
  body,
  actionLabel,
  onAction,
  compact = false,
}: {
  icon?: LucideIcon;
  tone?: EmptyTone;
  title?: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
}) {
  const conf = tone ? EMPTY_TONE_CONF[tone] : undefined;
  const Icon = icon ?? conf?.icon ?? PackageOpen;
  const titleText = title ?? conf?.title ?? '';
  const bodyText = body ?? conf?.body ?? '';
  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-center overflow-hidden rounded-panel border border-line-hairline bg-surface-1 text-center',
        compact ? 'rounded-card border-dashed border-line-strong bg-surface-2/40 px-4 py-6' : 'min-h-[280px] p-10',
      )}
    >
      {!compact && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] bg-cover bg-center"
          style={{ backgroundImage: "url('/signal-field-fallback.png')" }}
        />
      )}
      <Icon className={cn('relative mb-4 text-text-3', compact ? 'mb-2 h-6 w-6' : 'h-10 w-10')} strokeWidth={1.25} />
      <div className={cn('relative font-display text-text-1', compact ? 'text-small' : 'text-h2')}>{titleText}</div>
      <p className={cn('relative max-w-sm text-text-2', compact ? 'mt-1 text-caption' : 'mt-2 text-body')}>{bodyText}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="relative mt-5 rounded-chip border border-teal/40 bg-teal-dim px-4 py-2 text-small font-medium text-teal transition-colors hover:border-teal"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
