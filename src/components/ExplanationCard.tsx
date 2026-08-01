// Explanation card (spec UX-25) — the standard face of an intelligent recommendation:
// what is proposed, why, on what evidence, what is missing, how confident, whose
// approval, and a way to push back. Origin (rule / model / human) is always labeled.
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { ListChecks, Sparkles, User, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

export type ExplanationOrigin = 'rule' | 'model' | 'human';

const ORIGIN_CONF: Record<ExplanationOrigin, { icon: LucideIcon; label: string; cls: string }> = {
  rule: { icon: ListChecks, label: 'rule', cls: 'text-text-2 border-line-strong bg-surface-2' },
  model: { icon: Sparkles, label: 'model', cls: 'text-teal border-teal/40 bg-teal-dim' },
  human: { icon: User, label: 'human', cls: 'text-ember border-ember/40 bg-ember-dim' },
};

export default function ExplanationCard({
  origin,
  title,
  outcome,
  facts,
  missing,
  confidence,
  freshness,
  approval,
  onDismiss,
  className,
}: {
  origin: ExplanationOrigin;
  /** the recommendation or proposed next action */
  title: string;
  /** the outcome the recommendation is intended to improve */
  outcome?: string;
  /** material facts/rules used */
  facts: string[];
  /** missing or conflicting evidence */
  missing?: string[];
  /** 0..100 */
  confidence?: number;
  /** e.g. 'memory updated 06:00' */
  freshness?: string;
  /** approval required — and by whom */
  approval?: { required: boolean; who?: string };
  /** dismiss / feedback affordance */
  onDismiss?: () => void;
  className?: string;
}) {
  const o = ORIGIN_CONF[origin];
  const OriginIcon = o.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: EASE }}
      className={cn('rounded-card border border-line-hairline bg-surface-2 p-3', className)}
    >
      <div className="flex items-start gap-2">
        <span className={cn('flex shrink-0 items-center gap-1 rounded-chip border px-1.5 py-px text-[10px] font-medium uppercase tracking-wide', o.cls)}>
          <OriginIcon className="h-3 w-3" /> {o.label}
        </span>
        <span className="min-w-0 flex-1 text-caption text-text-1">{title}</span>
        {onDismiss && (
          <button
            onClick={onDismiss}
            title="Dismiss — tell the Conductor this wasn't useful"
            className="shrink-0 rounded p-0.5 text-text-3 transition-colors hover:text-text-1"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {outcome && <div className="mt-1.5 text-caption text-text-3">Aims to improve: {outcome}</div>}

      <ul className="mt-1.5 space-y-1 text-caption text-text-2">
        {facts.map((f) => (
          <li key={f} className="flex gap-1.5">
            <span className="text-text-3">·</span>
            <span className="min-w-0 flex-1">{f}</span>
          </li>
        ))}
      </ul>

      {missing && missing.length > 0 && (
        <div className="mt-1.5 text-caption text-warn">
          Missing / conflicting: {missing.join(' · ')}
        </div>
      )}

      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-text-3">
        {confidence !== undefined && <span>confidence {confidence}%</span>}
        {freshness && <span>{freshness}</span>}
        {approval && (
          <span className={approval.required ? 'text-warn' : undefined}>
            approval {approval.required ? `required${approval.who ? ` · ${approval.who}` : ''}` : 'not required'}
          </span>
        )}
      </div>
    </motion.div>
  );
}
