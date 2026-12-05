import InfoCTA from "../../components/info/InfoCTA";
import InfoCard from "../../components/info/InfoCard";
import InfoPageHeader from "../../components/info/InfoPageHeader";
import ScrollReveal from "../../components/home/ScrollReveal";
import { CONTACT_INFORMATION, CONTACT_OPTIONS, CONTACT_TOPICS } from "../../constants/contact";
import { ROUTES } from "../../routes/routePaths";

const ContactPage = () => (
  <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-8 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-6xl space-y-8">
      <InfoPageHeader {...CONTACT_INFORMATION} icon="fa-headset" />
      <ScrollReveal>
        <section className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <i className="fa-solid fa-circle-info mt-1 text-amber-300" aria-hidden="true" />
            <p className="text-sm leading-7 text-[var(--nc-text-secondary)]">{CONTACT_INFORMATION.note}</p>
          </div>
        </section>
      </ScrollReveal>
      <section>
        <div className="mb-5"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--nc-primary)]">Useful starting points</p><h2 className="mt-2 text-2xl font-black tracking-tight text-[var(--nc-text-primary)]">Get help in a few clicks</h2></div>
        <div className="grid gap-5 md:grid-cols-3">
          {CONTACT_OPTIONS.map((option, index) => <InfoCard key={option.title} {...option} link={{ label: option.action, path: option.path }} delay={index * 90} />)}
        </div>
      </section>
      <ScrollReveal>
        <section className="grid gap-6 rounded-3xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div><p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--nc-primary)]">Common topics</p><h2 className="mt-3 text-2xl font-black tracking-tight text-[var(--nc-text-primary)]">The fastest answer may already be here.</h2><p className="mt-3 text-sm leading-7 text-[var(--nc-text-secondary)]">Explore the verified customer capabilities and current policy boundaries before you need to reach out.</p></div>
          <ul className="grid gap-3 sm:grid-cols-2">{CONTACT_TOPICS.map((topic) => <li key={topic} className="flex items-start gap-3 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-4 text-sm text-[var(--nc-text-secondary)]"><i className="fa-solid fa-check mt-1 text-xs text-[var(--nc-primary)]" aria-hidden="true" /><span>{topic}</span></li>)}</ul>
        </section>
      </ScrollReveal>
      <InfoCTA title="Ready to continue shopping?" description="Return to the storefront, browse the catalogue, or review the questions customers ask most often." links={[{ label: "Shop products", path: ROUTES.SHOP }, { label: "Read FAQs", path: ROUTES.INFO.FAQ }]} />
    </div>
  </main>
);

export default ContactPage;
