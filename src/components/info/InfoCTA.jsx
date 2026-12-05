import { Link } from "react-router-dom";

import ScrollReveal from "../home/ScrollReveal";

const InfoCTA = ({ eyebrow = "Keep exploring", title, description, links = [] }) => (
  <ScrollReveal>
    <section className="overflow-hidden rounded-3xl border border-[var(--nc-primary)]/20 bg-[var(--nc-primary)]/8 p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--nc-primary)]">
        {eyebrow}
      </p>
      <div className="mt-3 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-black tracking-tight text-[var(--nc-text-primary)] sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--nc-text-secondary)]">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-4 py-3 text-sm font-bold text-[var(--nc-text-primary)] transition-colors hover:border-[var(--nc-primary)]/50 hover:text-[var(--nc-primary)]"
            >
              {link.label}
              <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  </ScrollReveal>
);

export default InfoCTA;
