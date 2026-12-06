import { CreditCard } from "lucide-react";

const CreditCardPreview = ({
  cardholder = "",
  cardNumber = "",
  maskedNumber = "",
  expiry = "",
  brand = "CARD",
  cvc = "",
  isFlipped = false,
}) => {
  const digits = cardNumber.replace(/\D/g, "");
  const groupedNumber = digits.match(/.{1,4}/g)?.join(" ") || "";
  const previewNumber = maskedNumber || (groupedNumber ? groupedNumber.padEnd(19, "•") : "•••• •••• •••• ••••");
  const maskedCvc = cvc ? "•".repeat(cvc.length) : "•••";

  return (
    <div className="mx-auto w-full max-w-[390px] [perspective:1200px]">
      <div className={`relative aspect-[1.586/1] w-full rounded-2xl transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? "[transform:rotateY(180deg)]" : ""}`}>
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#26384d] via-[#14283d] to-[#071521] p-5 text-white shadow-2xl [backface-visibility:hidden] sm:p-6">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/10" /><div className="absolute -bottom-32 -left-10 h-64 w-64 rounded-full border border-cyan-200/10" />
          <div className="relative flex h-full flex-col justify-between">
            <div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/55">NexCart</p><p className="mt-1 text-xs text-white/75">DEMO PAYMENT CARD</p></div><CreditCard size={27} className="text-white/80" /></div>
            <div className="flex items-center gap-3"><div className="h-8 w-11 rounded-md border border-amber-100/40 bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 shadow-inner"><div className="grid h-full grid-cols-2 grid-rows-2 p-1"><span className="border-b border-r border-amber-900/30" /><span className="border-b border-amber-900/30" /><span className="border-r border-amber-900/30" /><span /></div></div><span className="text-[9px] font-semibold uppercase tracking-widest text-white/55">Chip</span></div>
            <div><p className="font-mono text-[clamp(13px,3.6vw,19px)] tracking-[0.12em] text-white drop-shadow">{previewNumber}</p><div className="mt-4 flex items-end justify-between gap-3"><div className="min-w-0"><p className="text-[8px] uppercase tracking-[0.2em] text-white/50">Cardholder</p><p className="mt-1 truncate text-xs font-semibold uppercase tracking-wider">{cardholder.trim() || "YOUR NAME"}</p></div><div className="shrink-0 text-right"><p className="text-[8px] uppercase tracking-[0.2em] text-white/50">Expires</p><p className="mt-1 font-mono text-xs">{expiry || "MM/YY"}</p></div><div className="text-right text-lg font-black italic tracking-tighter text-white/85">{brand}</div></div></div>
          </div>
        </div>
        <div className="absolute inset-0 overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-[#1c3045] to-[#071521] text-white shadow-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]"><div className="mt-7 h-12 bg-black/80" /><div className="px-6 pt-5"><div className="flex items-center justify-end gap-3"><div className="h-9 flex-1 rounded bg-white/15" /><div className="w-16 rounded bg-white px-2 py-2 text-right font-mono text-sm italic text-slate-900">{maskedCvc}</div></div><p className="mt-3 text-right text-[9px] uppercase tracking-[0.2em] text-white/50">Security code</p><p className="mt-5 text-[10px] leading-4 text-white/55">Demo card preview only. No payment is processed and no card data is stored.</p></div></div>
      </div>
      <p className="mt-4 text-center text-[11px] text-(--nc-text-muted)">Live card preview · Demo only</p>
    </div>
  );
};

export default CreditCardPreview;
