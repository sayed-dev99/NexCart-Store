import InfoCTA from "../../components/info/InfoCTA";
import InfoPageHeader from "../../components/info/InfoPageHeader";
import ScrollReveal from "../../components/home/ScrollReveal";
import {
  RETURN_BOUNDARIES,
  RETURN_LINKS,
  RETURN_STEPS,
  RETURNS_INFORMATION,
} from "../../constants/returns";

const ReturnsPage = () => (
  <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-8 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl space-y-8">
      <InfoPageHeader
        {...RETURNS_INFORMATION}
        icon="fa-arrow-rotate-left"
        action={{ label: "Open my orders", path: RETURN_LINKS[0].path }}
      />
      <ScrollReveal>
        <section className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <i
              className="fa-solid fa-scale-balanced mt-1 text-amber-300"
              aria-hidden="true"
            />
            <p className="text-sm leading-7 text-[var(--nc-text-secondary)]">
              {RETURNS_INFORMATION.policyNote}
            </p>
          </div>
        </section>
      </ScrollReveal>
      <section>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--nc-primary)]">
            What the storefront supports
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-[var(--nc-text-primary)]">
            A responsible next step
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {RETURN_STEPS.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 90}>
              <article className="h-full rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-6">
                <span className="text-sm font-black text-[var(--nc-primary)]">
                  {step.number}
                </span>
                <h3 className="mt-6 text-lg font-bold text-[var(--nc-text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--nc-text-secondary)]">
                  {step.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
      <ScrollReveal>
        <section className="rounded-3xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--nc-primary)]">
                Important distinction
              </p>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-[var(--nc-text-primary)]">
                Cancellation is not the same as a return.
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--nc-text-secondary)]">
                The connected customer API documents cancellation for early
                order statuses. A post-delivery returns and refunds workflow has
                not been connected yet.
              </p>
            </div>
            <ul className="space-y-3">
              {RETURN_BOUNDARIES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-4 text-sm leading-6 text-[var(--nc-text-secondary)]"
                >
                  <i
                    className="fa-solid fa-check mt-1 text-xs text-[var(--nc-primary)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </ScrollReveal>
      <InfoCTA
        title="Want to understand the order journey?"
        description="Check your orders or browse the FAQ guide for verified answers about status, payment, and account features."
        links={RETURN_LINKS}
      />
    </div>
  </main>
);

export default ReturnsPage;
