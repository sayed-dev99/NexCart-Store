import {
  ArrowRight,
  CreditCard,
  PackageCheck,
  ShoppingBag,
} from "lucide-react";

import ScrollReveal from "./ScrollReveal";

const steps = [
  {
    icon: ShoppingBag,
    number: "01",
    title: "Discover Products",
    description: "Explore our collections and find products you'll love.",
  },
  {
    icon: CreditCard,
    number: "02",
    title: "Place Your Order",
    description: "Add your favorites to the cart and complete checkout.",
  },
  {
    icon: PackageCheck,
    number: "03",
    title: "Enjoy Your Purchase",
    description: "Sit back and get your order delivered to your doorstep.",
  },
];

const HowItWorks = () => {
  return (
    <section className="nc-process-section px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--nc-primary)]">
            Simple by design
          </p>

          <h2 className="text-3xl font-black text-[var(--nc-text-primary)] sm:text-4xl">
            How It <span className="nc-gradient-text">Works</span>
          </h2>

          <p className="mt-4 text-[var(--nc-text-secondary)]">
            Three simple steps to a better shopping experience.
          </p>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <ScrollReveal key={step.number} delay={index * 120}>
                <div className="relative h-full rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-8 text-center">
                  <span className="absolute right-6 top-5 text-4xl font-black text-[var(--nc-primary)]/10">
                    {step.number}
                  </span>

                  <div className="nc-category-icon mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl">
                    <Icon size={30} />
                  </div>

                  <h3 className="text-xl font-bold text-[var(--nc-text-primary)]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[var(--nc-text-secondary)]">
                    {step.description}
                  </p>

                  {index !== steps.length - 1 && (
                    <ArrowRight
                      className="absolute -right-5 top-1/2 hidden -translate-y-1/2 text-[var(--nc-primary)] md:block"
                      size={24}
                    />
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
