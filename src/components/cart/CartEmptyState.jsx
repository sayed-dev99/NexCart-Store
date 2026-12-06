import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag } from "lucide-react";

const CartEmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-5 py-16 text-center sm:py-20">
      <div className="relative mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-[var(--nc-primary)]/10">
        <ShoppingBag size={42} className="text-[var(--nc-primary)]" />
        <span className="absolute -right-1 -top-1 h-5 w-5 rounded-full border-4 border-[var(--nc-bg-card)] bg-[var(--nc-primary)]" />
      </div>

      <span className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[var(--nc-primary)]">
        Your next favorite is waiting
      </span>

      <h2 className="text-2xl font-bold text-[var(--nc-text-primary)] sm:text-3xl">
        Your cart is feeling lonely
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-[var(--nc-text-secondary)]">
        You haven't added anything yet. Explore our collection and find
        something you'll love.
      </p>

      <Link
        to="/shop"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110"
      >
        Explore Products
        <ArrowRight size={18} />
      </Link>
    </div>
  );
};

export default CartEmptyState;
