import {
  Banknote,
  CreditCard,
  Wallet,
  Smartphone,
  Check,
  LockKeyhole,
} from "lucide-react";

const paymentMethods = [
  {
    id: "cash",
    title: "Cash on Delivery",
    description: "Pay in cash when your order arrives.",
    badge: "Available",
    icon: Banknote,
    iconClass: "bg-emerald-400/10 text-emerald-400",
  },
  {
    id: "stripe",
    title: "Credit / Debit Card",
    description: "Try our interactive card payment demo.",
    badge: "Card demo",
    icon: CreditCard,
    iconClass: "bg-violet-400/10 text-violet-400",
  },
  {
    id: "paypal",
    title: "PayPal",
    description: "Explore the PayPal checkout demonstration.",
    badge: "Demo",
    icon: Wallet,
    iconClass: "bg-blue-400/10 text-blue-400",
  },
  {
    id: "paymob",
    title: "Paymob",
    description: "Explore the Paymob payment demonstration.",
    badge: "Demo",
    icon: Smartphone,
    iconClass: "bg-amber-400/10 text-amber-400",
  },
];

const PaymentMethodSelector = ({ value = "cash", onChange }) => {
  return (
    <section className="space-y-4">
      <div>
        <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-(--nc-primary)">
          Payment preference
        </p>

        <h2 className="mt-1 text-xl font-black text-(--nc-text-primary)">
          How would you like to pay?
        </h2>

        <p className="mt-1 text-sm text-(--nc-text-muted)">
          Choose your preferred payment method.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {paymentMethods.map((method) => {
          const Icon = method.icon;
          const isSelected = value === method.id;

          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onChange?.(method.id)}
              aria-pressed={isSelected}
              className={`relative w-full rounded-2xl border p-4 text-left transition duration-200 ${
                isSelected
                  ? "border-(--nc-primary) bg-(--nc-primary)/5 shadow-lg shadow-(--nc-primary)/5"
                  : "border-(--nc-border) bg-(--nc-bg-card) hover:border-(--nc-border-hover) hover:bg-(--nc-bg-hover)"
              }`}
            >
              <div className="flex items-start gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${method.iconClass}`}
                >
                  <Icon size={22} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-(--nc-text-primary)">
                      {method.title}
                    </span>

                    <span className="rounded-full bg-(--nc-bg-elevated) px-2 py-1 text-[10px] font-bold text-(--nc-text-muted)">
                      {method.badge}
                    </span>
                  </span>

                  <span className="mt-1 block text-xs leading-5 text-(--nc-text-muted)">
                    {method.description}
                  </span>
                </span>

                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                    isSelected
                      ? "border-(--nc-primary) bg-(--nc-primary) text-[#071521]"
                      : "border-(--nc-border)"
                  }`}
                >
                  {isSelected && <Check size={13} strokeWidth={3} />}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 rounded-xl border border-(--nc-border) bg-(--nc-bg-card) p-3 text-xs text-(--nc-text-muted)">
        <LockKeyhole size={15} className="shrink-0 text-(--nc-primary)" />
        <span>
          Stripe, PayPal, and Paymob are frontend demonstrations until their
          respective backend payment integrations are configured.
        </span>
      </div>
    </section>
  );
};

export default PaymentMethodSelector;
