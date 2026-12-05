import {
  normalizeOrderStatus,
  formatOrderStatus,
} from "../../utils/orderHelpers";

const STATUS_STYLES = {
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  confirmed: "bg-sky-500/10 text-sky-400 border-sky-500/20",
  processing: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  shipped: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  delivered: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  cancelled: "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

const OrderStatusBadge = ({ status }) => {
  const normalized = normalizeOrderStatus(status);
  const styles =
    STATUS_STYLES[normalized] ||
    "bg-[var(--nc-bg-hover)] text-[var(--nc-text-secondary)] border-[var(--nc-border)]";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${styles}`}
    >
      <span className="mr-2 h-1.5 w-1.5 rounded-full bg-current" />
      {formatOrderStatus(status)}
    </span>
  );
};

export default OrderStatusBadge;
