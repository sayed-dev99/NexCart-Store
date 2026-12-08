import { Link } from "react-router-dom";

import ScrollReveal from "../home/ScrollReveal";

const InfoCard = ({ icon, title, description, children, link, delay = 0 }) => {
  const content = (
    <div className="h-full rounded-2xl border border-[var(--nc-border)] nc-dashboard-card bg-[var(--nc-bg-card)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--nc-border-hover)] hover:shadow-[var(--nc-shadow)] sm:p-6">
      {icon && (
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--nc-primary)]/10 text-[var(--nc-primary)]">
          <i className={`fa-solid ${icon}`} aria-hidden="true" />
        </div>
      )}
      <h2 className="text-lg font-bold text-[var(--nc-text-primary)]">{title}</h2>
      {description && <p className="mt-2 text-sm leading-6 text-[var(--nc-text-secondary)]">{description}</p>}
      {children}
      {link && (
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--nc-primary)]">
          {link.label}
          <i className="fa-solid fa-arrow-right text-xs" aria-hidden="true" />
        </span>
      )}
    </div>
  );

  return (
    <ScrollReveal delay={delay} className="h-full">
      {link ? <Link to={link.path} className="block h-full">{content}</Link> : content}
    </ScrollReveal>
  );
};

export default InfoCard;
