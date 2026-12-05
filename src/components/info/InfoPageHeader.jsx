import { Link } from "react-router-dom";

import ScrollReveal from "../home/ScrollReveal";

const InfoPageHeader = ({ eyebrow, title, description, icon, action }) => (
  <ScrollReveal>
    <header className="relative overflow-hidden rounded-3xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-6 py-12 shadow-[var(--nc-shadow)] sm:px-10 sm:py-16">
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[var(--nc-primary)]/10 blur-3xl" />
      <div className="relative max-w-3xl">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--nc-primary)]/25 bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
          <i className={`fa-solid ${icon} text-lg`} aria-hidden="true" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--nc-primary)]">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-black tracking-tight text-[var(--nc-text-primary)] sm:text-5xl sm:leading-[1.08]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--nc-text-secondary)] sm:text-lg">
          {description}
        </p>
        {action && (
          <Link
            to={action.path}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-[var(--nc-primary-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--nc-primary)]/50"
          >
            {action.label}
            <i className="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true" />
          </Link>
        )}
      </div>
    </header>
  </ScrollReveal>
);

export default InfoPageHeader;
