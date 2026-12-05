import { useState } from "react";

const FAQAccordion = ({ items }) => {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <article key={item.id} className="overflow-hidden rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)]">
            <h2>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left transition-colors hover:bg-[var(--nc-bg-hover)] sm:px-6"
              >
                <span className="font-bold text-[var(--nc-text-primary)]">{item.question}</span>
                <i className={`fa-solid ${isOpen ? "fa-minus" : "fa-plus"} shrink-0 text-xs text-[var(--nc-primary)]`} aria-hidden="true" />
              </button>
            </h2>
            <div
              id={`faq-answer-${item.id}`}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-[var(--nc-border)] px-5 py-5 text-sm leading-7 text-[var(--nc-text-secondary)] sm:px-6">
                  {item.answer}
                </p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default FAQAccordion;
