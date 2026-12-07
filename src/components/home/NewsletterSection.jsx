import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "react-toastify";

import ScrollReveal from "./ScrollReveal";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) return;

    toast.info("Newsletter subscriptions will be available soon.");

    setEmail("");
  };

  return (
    <section className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <div className="nc-newsletter relative overflow-hidden rounded-3xl px-6 py-16 text-center sm:px-12">
            <div className="nc-newsletter-orbit" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <Mail size={29} className="text-white" />
              </div>

              <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-white/80">
                Stay in the loop
              </p>

              <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl">
                Stay Updated.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Get the latest news, exciting arrivals, and exclusive shopping
                updates from NexCart.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-9 flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row sm:rounded-full"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email address"
                  className="min-w-0 flex-1 rounded-xl px-5 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 sm:rounded-full"
                  aria-label="Email address"
                />

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-7 py-3 text-sm font-bold text-white transition hover:bg-slate-800 sm:rounded-full"
                >
                  Subscribe
                  <ArrowRight size={17} />
                </button>
              </form>

              <p className="mt-5 text-xs text-white/70">
                No spam. Just updates from NexCart.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default NewsletterSection;
