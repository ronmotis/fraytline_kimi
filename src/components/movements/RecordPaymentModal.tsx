import { useState } from 'react';
import { motion } from 'framer-motion';
import { Landmark, X } from 'lucide-react';
import { useStore, fmtMoney, PAYMENT_METHOD_LABEL } from '@/store';
import type { Currency, Movement, PaymentMethod } from '@/store';
import { cn } from '@/lib/utils';

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];
const METHODS: PaymentMethod[] = ['bank', 'mobile-money', 'cash', 'cheque'];

/**
 * Record a payment observation against a movement — Fraytline is a system of
 * record only: the money moves outside (bank, mobile money, cash); this logs
 * that it was observed. New observations enter as trust 'reported' (CAP-21).
 */
export default function RecordPaymentModal({
  movement,
  outstanding,
  onClose,
}: {
  movement: Movement;
  outstanding: number;
  onClose: () => void;
}) {
  const recordPayment = useStore((s) => s.recordPayment);
  const [amount, setAmount] = useState(String(outstanding > 0 ? outstanding : movement.price.amount));
  const [method, setMethod] = useState<PaymentMethod>('bank');
  const [reference, setReference] = useState('');
  const currency: Currency = movement.price.currency;

  const amt = Number(amount);
  const valid = Number.isFinite(amt) && amt > 0;
  const closes = valid && amt >= outstanding;

  const submit = () => {
    if (!valid) return;
    recordPayment(movement.id, { amount: amt, currency, method, reference: reference.trim() || undefined });
    onClose();
  };

  const inputCls =
    'w-full rounded-card border border-line-hairline bg-surface-2/60 px-3 py-2 text-small text-text-1 outline-none transition-colors placeholder:text-text-3 focus:border-teal/50';

  return (
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-canvas/70 backdrop-blur-[2px]" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="absolute left-1/2 top-16 -ml-[210px] w-[420px] rounded-panel border border-line-hairline bg-surface-1 p-5 shadow-modal"
      >
        <div className="mb-1 flex items-center justify-between">
          <div className="flex items-center gap-2 text-body-strong text-text-1">
            <Landmark className="h-4 w-4 text-teal" /> Record payment observation · {movement.id}
          </div>
          <button onClick={onClose} className="rounded p-1 text-text-3 hover:text-text-1"><X className="h-4 w-4" /></button>
        </div>
        <p className="mb-4 text-caption text-text-3">
          {movement.customer} · invoice value {fmtMoney(movement.price)}
          {outstanding > 0 && outstanding < movement.price.amount && (
            <> · outstanding <span className="font-mono text-ember">{fmtMoney({ amount: outstanding, currency })}</span></>
          )}
        </p>

        <div className="space-y-3">
          <div className="grid grid-cols-[1fr_96px] gap-3">
            <label className="block">
              <span className="mb-1 block text-micro uppercase tracking-wide text-text-3">Amount</span>
              <input
                autoFocus
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                inputMode="decimal"
                className={cn(inputCls, 'font-mono')}
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-micro uppercase tracking-wide text-text-3">Currency</span>
              <div className="rounded-card border border-line-hairline bg-surface-2/40 px-3 py-2 text-small text-text-2">{currency}</div>
            </label>
          </div>

          <div>
            <span className="mb-1 block text-micro uppercase tracking-wide text-text-3">Method</span>
            <div className="flex flex-wrap gap-1.5">
              {METHODS.map((m) => (
                <button
                  key={m}
                  onClick={() => setMethod(m)}
                  className={cn(
                    'rounded-chip border px-2.5 py-1 text-caption transition-colors',
                    method === m ? 'border-teal/50 bg-teal-dim text-teal' : 'border-line-hairline text-text-3 hover:text-text-2',
                  )}
                >
                  {PAYMENT_METHOD_LABEL[m]}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="mb-1 block text-micro uppercase tracking-wide text-text-3">Reference (optional)</span>
            <input
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              placeholder="e.g. TT-88412 · M-PESA QX7…"
              className={inputCls}
            />
          </label>

          {valid && outstanding > 0 && (
            <div className={cn(
              'rounded-card border px-3 py-2 text-caption',
              closes ? 'border-ok/30 bg-ok/5 text-ok' : 'border-line-hairline bg-surface-2/50 text-text-2',
            )}>
              {closes
                ? 'Closes the balance — movement will settle if delivered.'
                : <>Partial observation — <span className="font-mono">{fmtMoney({ amount: outstanding - amt, currency })}</span> remains after this.</>}
            </div>
          )}

          <div className="rounded-card border border-teal/20 bg-teal-dim/30 px-3 py-2 text-caption text-teal">
            Fraytline is a system of record — no money moves here. This logs a payment
            observed outside (bank, mobile money, cash) into the audit ledger.
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            disabled={!valid}
            onClick={submit}
            className="rounded-chip bg-ember px-4 py-2 text-small font-medium text-canvas transition-colors hover:bg-ember-hi disabled:cursor-not-allowed disabled:opacity-40"
          >
            Record observation
          </button>
          <button onClick={onClose} className="rounded-chip px-3 py-2 text-small text-text-3 transition-colors hover:text-text-1">Cancel</button>
        </div>
      </motion.div>
    </div>
  );
}
