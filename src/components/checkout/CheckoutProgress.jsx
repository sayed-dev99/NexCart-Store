import { Check, MapPin, ShoppingBag, CheckCircle2 } from "lucide-react";

const STEPS = [
  {
    id: "cart",
    label: "Shopping Cart",
    description: "Review your items",
    icon: ShoppingBag,
  },
  {
    id: "checkout",
    label: "Checkout",
    description: "Shipping & payment",
    icon: MapPin,
  },
  {
    id: "confirmation",
    label: "Confirmation",
    description: "Order completed",
    icon: CheckCircle2,
  },
];

const CheckoutProgress = ({ currentStep = "cart" }) => {
  const activeIndex = STEPS.findIndex((step) => step.id === currentStep);
  const progress =
    activeIndex < 0 ? 0 : (activeIndex / (STEPS.length - 1)) * 100;

  return (
    <section className="w-full rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-4 py-6 sm:px-7">
      <div className="relative">
        <div className="absolute left-[16.66%] right-[16.66%] top-5 h-0.5 -translate-y-1/2 bg-[var(--nc-border)]">
          <div
            className="h-full bg-[var(--nc-primary)] transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="relative grid grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            const completed = index < activeIndex;
            const active = index === activeIndex;

            return (
              <div
                key={step.id}
                className="flex flex-col items-center text-center"
              >
                <div
                  className={[
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-500",
                    completed || active
                      ? "border-[var(--nc-primary)] bg-[var(--nc-primary)] text-white"
                      : "border-[var(--nc-border)] bg-[var(--nc-bg-primary)] text-[var(--nc-text-muted)]",
                    active ? "shadow-[0_0_0_5px_rgba(0,184,219,0.12)]" : "",
                  ].join(" ")}
                >
                  {completed ? (
                    <Check size={19} strokeWidth={2.8} />
                  ) : (
                    <Icon size={18} />
                  )}
                </div>

                <span
                  className={[
                    "mt-3 text-xs font-semibold sm:text-sm",
                    active || completed
                      ? "text-[var(--nc-text-primary)]"
                      : "text-[var(--nc-text-muted)]",
                  ].join(" ")}
                >
                  {step.label}
                </span>

                <span className="mt-1 hidden text-xs text-[var(--nc-text-muted)] sm:block">
                  {step.description}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CheckoutProgress;
