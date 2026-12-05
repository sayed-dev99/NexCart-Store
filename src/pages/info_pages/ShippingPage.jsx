import InfoCTA from "../../components/info/InfoCTA";
import InfoPageHeader from "../../components/info/InfoPageHeader";
import ScrollReveal from "../../components/home/ScrollReveal";
import { SHIPPING_FACTS, SHIPPING_INFORMATION, SHIPPING_LINKS, SHIPPING_STEPS } from "../../constants/shipping";

const ShippingPage = () => (
  <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-8 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl space-y-8">
      <InfoPageHeader {...SHIPPING_INFORMATION} icon="fa-truck-fast" action={{ label: "View my orders", path: SHIPPING_LINKS[0].path }} />
      <ScrollReveal>
        <section className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 sm:p-6"><div className="flex items-start gap-4"><i className="fa-solid fa-circle-info mt-1 text-amber-300" aria-hidden="true" /><p className="text-sm leading-7 text-[var(--nc-text-secondary)]">{SHIPPING_INFORMATION.policyNote}</p></div></section>
      </ScrollReveal>
      <section>
        <div className="mb-5"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--nc-primary)]">The customer journey</p><h2 className="mt-2 text-2xl font-black tracking-tight text-[var(--nc-text-primary)]">From cart to doorstep</h2></div>
        <div className="grid gap-5 md:grid-cols-3">{SHIPPING_STEPS.map((step, index) => <ScrollReveal key={step.number} delay={index * 90}><article className="h-full rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-6"><div className="flex items-center justify-between"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]"><i className={`fa-solid ${step.icon}`} aria-hidden="true" /></div><span className="text-3xl font-black text-[var(--nc-border)]">{step.number}</span></div><h3 className="mt-6 text-lg font-bold text-[var(--nc-text-primary)]">{step.title}</h3><p className="mt-2 text-sm leading-6 text-[var(--nc-text-secondary)]">{step.description}</p></article></ScrollReveal>)}</div>
      </section>
      <ScrollReveal>
        <section className="rounded-3xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] p-6 sm:p-8"><div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--nc-primary)]">What is confirmed</p><h2 className="mt-3 text-2xl font-black tracking-tight text-[var(--nc-text-primary)]">Use the order itself as your source of truth.</h2><p className="mt-3 text-sm leading-7 text-[var(--nc-text-secondary)]">The customer-facing API returns the order’s shipping address, fee when available, and delivery status. These are the details the storefront can reliably show.</p></div><dl className="divide-y divide-[var(--nc-border)] rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-5">{SHIPPING_FACTS.map((fact) => <div key={fact.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:justify-between sm:gap-5"><dt className="text-sm font-bold text-[var(--nc-text-primary)]">{fact.label}</dt><dd className="text-sm text-[var(--nc-text-secondary)] sm:text-right">{fact.value}</dd></div>)}</dl></div></section>
      </ScrollReveal>
      <InfoCTA title="Need a little more context?" description="Read common customer questions or return to the order history to check the latest information for your purchase." links={SHIPPING_LINKS} />
    </div>
  </main>
);

export default ShippingPage;
