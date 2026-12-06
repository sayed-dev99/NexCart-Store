import { Info, LockKeyhole, ShieldCheck } from "lucide-react";

const CheckoutSecurityNote = () => (
  <aside className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-4">
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-amber-400">
        <Info size={19} />
      </span>
      <div>
        <h3 className="text-sm font-extrabold text-(--nc-text-primary)">Demo card experience</h3>
        <p className="mt-1 text-xs leading-5 text-(--nc-text-secondary)">
          This is a front-end demonstration. It does not charge a card, connect to Stripe,
          or verify card details with a bank. Do not enter real payment information.
        </p>
      </div>
    </div>
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-(--nc-border) pt-3 text-[11px] font-semibold text-(--nc-text-muted)">
      <span className="inline-flex items-center gap-1.5"><LockKeyhole size={13} /> No card data sent</span>
      <span className="inline-flex items-center gap-1.5"><ShieldCheck size={13} /> Demo validation only</span>
    </div>
  </aside>
);

export default CheckoutSecurityNote;
