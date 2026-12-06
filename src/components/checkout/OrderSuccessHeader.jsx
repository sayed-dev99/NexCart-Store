import { BadgeCheck } from "lucide-react";
const OrderSuccessHeader = ({ order }) => (
  <section className="relative overflow-hidden rounded-3xl border border-(--nc-border) bg-(--nc-bg-card) px-6 py-10 text-center shadow-2xl shadow-black/10 sm:px-10">
    <div className="pointer-events-none absolute left-1/2 top-0 h-52 w-52 -translate-x-1/2 rounded-full bg-(--nc-primary)/10 blur-3xl" />
    <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
      <BadgeCheck size={42} />
    </span>
    <p className="relative mt-5 text-[11px] font-extrabold uppercase tracking-[.24em] text-(--nc-primary)">
      Order confirmed
    </p>
    <h1 className="relative mt-2 text-3xl font-black text-(--nc-text-primary) sm:text-4xl">
      Thank you for shopping!
    </h1>
    <p className="relative mx-auto mt-3 max-w-md text-sm leading-6 text-(--nc-text-secondary)">
      Your order has been successfully submitted. We'll take care of the next
      steps.
    </p>
    <div className="relative mx-auto mt-7 max-w-lg rounded-2xl border border-(--nc-primary)/25 bg-(--nc-primary)/5 p-5 text-left">
      <p className="text-xs font-bold text-(--nc-text-muted)">
        Your order number
      </p>
      <p className="mt-1 break-all text-xl font-black text-(--nc-primary)">
        {order?._id}
      </p>
      <p className="mt-2 text-xs text-(--nc-text-muted)">
        Keep this reference for your records.
      </p>
    </div>
  </section>
);
export default OrderSuccessHeader;
