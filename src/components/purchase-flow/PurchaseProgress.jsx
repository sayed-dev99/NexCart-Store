import { Check, LockKeyhole, ShoppingBag, PackageCheck } from "lucide-react";

const STEPS = [
  { id: "cart", label: "Your cart", description: "Review items", Icon: ShoppingBag },
  { id: "checkout", label: "Checkout", description: "Delivery & payment", Icon: LockKeyhole },
  { id: "confirmation", label: "Confirmation", description: "Order placed", Icon: PackageCheck },
];

const PurchaseProgress = ({ currentStep = "cart" }) => {
  const activeIndex = Math.max(0, STEPS.findIndex((step) => step.id === currentStep));
  const progress = (activeIndex / (STEPS.length - 1)) * 100;

  return (
    <section
      aria-label="Purchase progress"
      className="rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) px-4 py-5 shadow-sm sm:px-7 sm:py-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.22em] text-(--nc-primary)">
            Your NexCart journey
          </p>
          <p className="mt-1 text-sm font-semibold text-(--nc-text-primary)">
            {STEPS[activeIndex].description}
          </p>
        </div>
        <span className="rounded-full border border-(--nc-primary)/20 bg-(--nc-primary)/10 px-3 py-1 text-xs font-bold text-(--nc-primary)">
          Step {activeIndex + 1} of {STEPS.length}
        </span>
      </div>

      <div className="relative">
        <div className="absolute left-[16.66%] right-[16.66%] top-5 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-(--nc-border)">
          <div
            className="h-full rounded-full bg-gradient-to-r from-(--nc-primary) to-cyan-300 shadow-[0_0_14px_color-mix(in_srgb,var(--nc-primary)_55%,transparent)] transition-[width] duration-700 ease-in-out motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>

        <ol className="relative grid grid-cols-3">
          {STEPS.map(({ id, label, Icon }, index) => {
            const completed = index < activeIndex;
            const active = index === activeIndex;

            return (
              <li key={id} className="flex min-w-0 flex-col items-center text-center">
                <span
                  className={[
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-500 motion-reduce:transition-none",
                    completed
                      ? "border-(--nc-primary) bg-(--nc-primary) text-white shadow-[0_0_18px_color-mix(in_srgb,var(--nc-primary)_35%,transparent)]"
                      : active
                        ? "border-(--nc-primary) bg-(--nc-bg-primary) text-(--nc-primary) shadow-[0_0_0_5px_color-mix(in_srgb,var(--nc-primary)_13%,transparent)]"
                        : "border-(--nc-border) bg-(--nc-bg-primary) text-(--nc-text-muted)",
                  ].join(" ")}
                  aria-current={active ? "step" : undefined}
                >
                  {completed ? <Check size={18} strokeWidth={3} /> : <Icon size={17} />}
                  {active && (
                    <span className="absolute inset-[-6px] rounded-full border border-(--nc-primary)/35 animate-pulse motion-reduce:animate-none" />
                  )}
                </span>
                <span
                  className={[
                    "mt-3 text-[11px] font-extrabold sm:text-sm",
                    active || completed
                      ? "text-(--nc-text-primary)"
                      : "text-(--nc-text-muted)",
                  ].join(" ")}
                >
                  {label}
                </span>
                <span className="mt-1 hidden text-[11px] text-(--nc-text-muted) sm:block">
                  {completed ? "Completed" : active ? "In progress" : "Up next"}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default PurchaseProgress;
