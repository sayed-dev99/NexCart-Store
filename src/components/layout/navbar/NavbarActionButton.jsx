import { Link } from "react-router-dom";

const NavbarActionButton = ({
  children,
  label,
  badge,
  to,
  onClick,
  animationTarget,
  className = "",
}) => {
  const Component = to ? Link : "button";

  const props = to ? { to } : { type: "button", onClick };

  return (
    <Component
      {...props}
      data-fly-target={animationTarget}
      aria-label={label}
      title={label}
      className={`
        group relative grid h-11 w-11 shrink-0 place-items-center
        rounded-xl border border-[var(--nc-border)]
        bg-[var(--nc-bg-card)]
        text-[var(--nc-text-secondary)]
        shadow-sm
        transition-all duration-200
        hover:-translate-y-0.5
        hover:border-[var(--nc-primary)]
        hover:bg-[var(--nc-primary-soft)]
        hover:text-[var(--nc-primary)]
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[var(--nc-primary)]/60
        motion-safe:active:translate-y-0
        motion-safe:active:scale-95
        ${className}
      `}
    >
      {children}

      {badge > 0 && (
        <span
          key={badge}
          className="
            absolute -right-2 -top-2 z-10
            flex min-h-5 min-w-5 items-center justify-center
            rounded-full border-2 border-[var(--nc-bg-secondary)]
            bg-rose-500 px-1
            text-[10px] font-black leading-none text-white
            shadow-md
            motion-safe:animate-[nc-badge-pop_220ms_ease-out]
          "
        >
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </Component>
  );
};

export default NavbarActionButton;
