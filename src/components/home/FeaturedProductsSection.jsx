import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import ProductCard from "../shop/products/ProductCard";
import ScrollReveal from "./ScrollReveal";

const FeaturedProductsSection = ({ products = [], isLoading = false }) => {
  return (
    <section className="nc-section nc-featured-section px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[var(--nc-primary)]">
              Our collection
            </p>

            <h2 className="text-3xl font-black text-[var(--nc-text-primary)] sm:text-4xl">
              Featured Products
            </h2>

            <p className="mt-3 text-[var(--nc-text-secondary)]">
              Discover our handpicked products and find something you love.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-3 self-start rounded-xl bg-[var(--nc-bg-card)] px-5 py-3 text-sm font-bold text-[var(--nc-primary)] transition hover:bg-[var(--nc-primary)] hover:text-white sm:self-auto"
          >
            View All Products
            <ArrowRight size={17} />
          </Link>
        </ScrollReveal>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[430px] animate-pulse rounded-2xl bg-[var(--nc-bg-card)]"
              />
            ))}
          </div>
        ) : products.length ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => (
              <ScrollReveal key={product._id} delay={index * 80}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-[var(--nc-border)] p-10 text-center text-[var(--nc-text-muted)]">
            No featured products are available right now.
          </p>
        )}
      </div>
    </section>
  );
};

export default FeaturedProductsSection;
