import { ArrowRight, ShoppingBag, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import ScrollReveal from "./ScrollReveal";

const HomeHero = () => {
  return (
    <section className="nc-hero relative overflow-hidden px-4 py-24 sm:px-6 lg:py-32">
      <div className="nc-hero-glow nc-hero-glow-one" />
      <div className="nc-hero-glow nc-hero-glow-two" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <ScrollReveal>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-700/40 bg-cyan-700/20 px-4 py-2 text-xs font-bold uppercase tracking-widest text-cyan-900 dark:border-cyan-400/40 dark:bg-cyan-900/50 dark:text-cyan-100">
              <Sparkles size={15} />
              Your premium shopping destination
            </div>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight text-[var(--nc-text-primary)] sm:text-6xl lg:text-7xl">
              Your World.
              <span className="nc-gradient-text block">One Cart.</span>
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="mt-7 max-w-xl text-base leading-8 text-[var(--nc-text-secondary)] sm:text-lg">
              Discover products you'll love, explore new possibilities, and
              enjoy a smarter shopping experience with NexCart.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="nc-primary-button inline-flex items-center gap-3 rounded-xl px-7 py-4 text-sm font-bold text-white"
              >
                Shop Now
                <ArrowRight size={18} />
              </Link>

              <a
                href="#categories"
                className="inline-flex items-center gap-3 rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-7 py-4 text-sm font-bold text-[var(--nc-text-primary)] transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)]"
              >
                <ShoppingBag size={18} />
                Explore Categories
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <p className="mt-9 flex items-center gap-3 text-sm text-[var(--nc-text-muted)]">
              <span className="h-px w-10 bg-[var(--nc-primary)]" />
              Quality products. Better prices. Smarter shopping.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal direction="right" delay={200}>
          <div className="relative mx-auto flex w-full items-center justify-center">
            <img
              src={`${import.meta.env.BASE_URL}logo/hero-electronics.png`}
              alt="Modern electronics and mobile accessories"
              className="nc-hero-product-image"
              loading="eager"
              fetchPriority="high"
              width={1448}
              height={1086}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default HomeHero;
