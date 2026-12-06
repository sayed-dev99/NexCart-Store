import { CheckCircle2, CircleDollarSign, Info, Smartphone } from "lucide-react";

const details = {
  paypal: {
    title: "PayPal demo checkout",
    description: "This preview represents where a PayPal sandbox approval step will appear.",
    icon: CircleDollarSign,
    accent: "text-sky-400",
  },
  paymob: {
    title: "Paymob demo checkout",
    description: "This preview represents where a Paymob hosted checkout step will appear.",
    icon: Smartphone,
    accent: "text-amber-500",
  },
};

const DemoPaymentMethodPanel = ({ method, onValidityChange }) => {
  const detail = details[method] || details.paypal;
  const Icon = detail.icon;

  return (
    <section className="space-y-4 rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-4 sm:p-6">
      <div className="flex items-start gap-3">
        <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-(--nc-primary)/10 ${detail.accent}`}><Icon size={22} /></span>
        <div><h2 className="font-extrabold text-(--nc-text-primary)">{detail.title}</h2><p className="mt-1 text-xs leading-5 text-(--nc-text-muted)">{detail.description}</p></div>
        <span className="ml-auto rounded-full bg-amber-400/10 px-2.5 py-1 text-[10px] font-bold text-amber-500">DEMO</span>
      </div>
      <div className="rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) p-4">
        <p className="flex items-start gap-2 text-sm font-bold text-(--nc-text-primary)"><Info size={17} className="mt-0.5 shrink-0 text-(--nc-primary)" />Provider integration required</p>
        <p className="mt-2 text-xs leading-5 text-(--nc-text-muted)">The backend currently exposes order creation only. No {method === "paypal" ? "PayPal" : "Paymob"} authorization or payment-status endpoint is available, so this demo does not claim a completed transaction.</p>
      </div>
      <label className="flex items-start gap-3 rounded-xl border border-(--nc-border) p-3 text-xs text-(--nc-text-secondary)">
        <input type="checkbox" onChange={(event) => onValidityChange(event.target.checked)} className="mt-0.5 accent-(--nc-primary)" />
        <span><strong className="text-(--nc-text-primary)">I understand this is a demo</strong><span className="mt-1 block text-(--nc-text-muted)">Place the order with the selected payment method value, without claiming provider payment completion.</span></span>
        <CheckCircle2 size={16} className="ml-auto shrink-0 text-(--nc-primary)" />
      </label>
    </section>
  );
};

export default DemoPaymentMethodPanel;
