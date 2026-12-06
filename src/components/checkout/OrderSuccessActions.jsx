import { ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
const OrderSuccessActions = ({ onViewOrders }) => (
  <div className="flex flex-col gap-3 sm:flex-row">
    <button
      type="button"
      onClick={onViewOrders}
      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-(--nc-primary) px-5 py-3.5 text-sm font-extrabold text-[#071521] transition hover:brightness-110"
    >
      View my orders <ArrowRight size={16} />
    </button>
    <Link
      to="/shop"
      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-(--nc-border) px-5 py-3.5 text-sm font-bold text-(--nc-text-primary) transition hover:border-(--nc-primary) hover:text-(--nc-primary)"
    >
      <ShoppingBag size={16} /> Continue shopping
    </Link>
  </div>
);
export default OrderSuccessActions;
