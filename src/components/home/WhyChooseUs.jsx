import { BadgeCheck, Headset, RefreshCcw, Truck } from "lucide-react";

import ScrollReveal from "./ScrollReveal";

const benefits = [
  {
    icon: BadgeCheck,
    title: "Quality Products",
    description:
      "Discover carefully selected products for your everyday needs.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description: "Get your purchases delivered straight to your doorstep.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "Enjoy a simpler shopping experience with convenient returns.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description: "We're here to help make your shopping experience better.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="nc-section nc-benefits-section px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-14 text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--nc-primary)]">
            The NexCart difference
          </p>

          <h2 className="text-3xl font-black text-[var(--nc-text-primary)] sm:text-4xl">
            Shopping made <span className="nc-gradient-text">better.</span>
          </h2>
        </ScrollReveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <ScrollReveal key={benefit.title} delay={index * 100}>
                <div className="nc-benefit-card h-full rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-7">
                  <div className="nc-category-icon mb-6 flex h-14 w-14 items-center justify-center rounded-xl">
                    <Icon size={26} />
                  </div>

                  <h3 className="text-lg font-bold text-[var(--nc-text-primary)]">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--nc-text-secondary)]">
                    {benefit.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
