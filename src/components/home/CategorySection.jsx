import { ArrowUpRight, Laptop, ShoppingBag, Layers } from "lucide-react";
import { Link } from "react-router-dom";

import ScrollReveal from "./ScrollReveal";

const CategorySection = ({ categories = [], isLoading = false }) => {
  const getCategoryIcon = (category) => {
    const value = category.toLowerCase();

    if (
      value.includes("electronic") ||
      value.includes("computer") ||
      value.includes("laptop")
    ) {
      return Laptop;
    }

    return ShoppingBag;
  };

  const displayCategories = categories.length === 2
    ? [
        ...categories,
        {
          name: "All Products",
          count: categories.reduce(
            (total, category) => total + (Number(category.count) || 0),
            0
          ),
          isAllProducts: true,
        },
      ]
    : categories;

  return (
    <section id="categories" className="nc-section px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal className="mb-14 text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.3em] text-[var(--nc-primary)]">
            Explore collections
          </p>

          <h2 className="text-3xl font-black text-[var(--nc-text-primary)] sm:text-4xl">
            Shop by <span className="nc-gradient-text">Category</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-[var(--nc-text-secondary)]">
            Browse our collections and discover something you'll love.
          </p>

          <div className="nc-section-line mx-auto mt-7" />
        </ScrollReveal>

        {isLoading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-52 animate-pulse rounded-2xl bg-[var(--nc-bg-card)]"
              />
            ))}
          </div>
        ) : categories.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {displayCategories.map((category, index) => {
              const Icon = category.isAllProducts
                ? Layers
                : getCategoryIcon(category.name);

              return (
                <ScrollReveal key={category.name} delay={index * 100}>
                  <Link
                    to={
                      category.isAllProducts
                        ? "/shop"
                        : `/shop?category=${encodeURIComponent(category.name)}`
                    }
                    className="nc-category-card group flex min-h-52 flex-col justify-between rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-7"
                  >
                    <div className="flex items-start justify-between">
                      <div className="nc-category-icon flex h-16 w-16 items-center justify-center rounded-2xl">
                        <Icon size={29} />
                      </div>

                      <ArrowUpRight
                        size={23}
                        className="text-[var(--nc-text-muted)] transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--nc-primary)]"
                      />
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-[var(--nc-text-primary)]">
                        {category.name}
                      </h3>

                      <p className="mt-2 text-sm text-[var(--nc-text-muted)]">
                        <span className="font-bold text-[var(--nc-primary)]">
                          {category.count}
                        </span>{" "}
                        {category.count === 1 ? "Product" : "Products"}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        ) : (
          <p className="text-center text-sm text-[var(--nc-text-muted)]">
            No categories are available yet.
          </p>
        )}
      </div>
    </section>
  );
};

export default CategorySection;
