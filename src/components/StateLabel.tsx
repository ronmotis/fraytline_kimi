// Truth/state chip (spec UX-12, DATA-09) — the map behind it lives in
// stateGrammar.ts (react-refresh keeps this file component-only).
import { STATE_CONF } from './stateGrammar';
import type { StateFamily } from './stateGrammar';
import { cn } from '@/lib/utils';

/** Compact state chip: icon + label + optional source + optional time/freshness. */
export default function StateLabel({
  state,
  label,
  source,
  at,
  className,
}: {
  state: StateFamily;
  label?: string;
  source?: string;
  at?: string;
  className?: string;
}) {
  const c = STATE_CONF[state];
  const Icon = c.icon;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-chip border px-1.5 py-px text-[10px] font-medium uppercase tracking-wide',
        c.cls,
        className,
      )}
    >
      <Icon className="h-3 w-3 shrink-0" />
      {label ?? c.defaultLabel}
      {source && <span className="font-normal normal-case opacity-75">· {source}</span>}
      {at && <span className="font-mono font-normal normal-case opacity-75">· {at}</span>}
    </span>
  );
}
