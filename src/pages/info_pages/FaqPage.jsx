import { useMemo, useState } from "react";

import FAQAccordion from "../../components/info/FAQAccordion";
import InfoPageHeader from "../../components/info/InfoPageHeader";
import ScrollReveal from "../../components/home/ScrollReveal";
import { FAQ_CATEGORIES, FAQ_ITEMS } from "../../constants/faq";

const FaqPage = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const matchesCategory = category === "all" || item.category === category;
      const matchesQuery = !normalizedQuery || `${item.question} ${item.answer}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  return (
    <main className="min-h-screen bg-transparent px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <InfoPageHeader eyebrow="Knowledge, made simple" title="Answers for the moments that matter." description="Search the NexCart customer guide for practical answers about orders, delivery, checkout, accounts, and products." icon="fa-circle-question" />
        <ScrollReveal>
          <section className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-6">
            <label htmlFor="faq-search" className="mb-3 block text-sm font-bold text-[var(--nc-text-primary)]">Search the guide</label>
            <div className="relative"><i className="fa-solid fa-magnifying-glass pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--nc-text-muted)]" aria-hidden="true" /><input id="faq-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try “cancel an order”" className="w-full rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-secondary)] py-3 pl-11 pr-4 text-sm text-[var(--nc-text-primary)] outline-none transition-colors placeholder:text-[var(--nc-text-muted)] focus:border-[var(--nc-primary)]" /></div>
            <div className="mt-4 flex flex-wrap gap-2" aria-label="FAQ categories">{FAQ_CATEGORIES.map((item) => <button key={item.id} type="button" onClick={() => setCategory(item.id)} aria-pressed={category === item.id} className={`rounded-full border px-4 py-2 text-xs font-bold transition-colors ${category === item.id ? "border-[var(--nc-primary)] bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]" : "border-[var(--nc-border)] text-[var(--nc-text-secondary)] hover:border-[var(--nc-border-hover)] hover:text-[var(--nc-text-primary)]"}`}>{item.label}</button>)}</div>
          </section>
        </ScrollReveal>
        <section className="grid gap-5 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:items-start">
          <ScrollReveal className="rounded-2xl border border-[var(--nc-primary)]/50 bg-[var(--nc-primary)]/20 p-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#007A99] dark:text-[#67E8F9]">
              {filteredItems.length} answers
            </p>
          <h2 className="mt-3 text-xl font-black tracking-tight text-[var(--nc-text-primary)] xl:whitespace-nowrap">
                      A calmer way to find your next step.
                    </h2><p className="mt-3 text-sm leading-7 text-[var(--nc-text-secondary)]">Answers are based on the storefront’s connected customer features and documented API capabilities.</p></ScrollReveal>
          <div>{filteredItems.length > 0 ? <FAQAccordion items={filteredItems} /> : <div className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-8 text-center"><i className="fa-solid fa-compass text-2xl text-[var(--nc-primary)]" aria-hidden="true" /><h2 className="mt-4 text-lg font-bold text-[var(--nc-text-primary)]">No matching answers</h2><p className="mt-2 text-sm text-[var(--nc-text-secondary)]">Try a broader search term or choose another category.</p></div>}</div>
        </section>
      </div>
    </main>
  );
};

export default FaqPage;
