import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Package } from "lucide-react";
import { getMyOrderById } from "../../api/orders";
import OrderSuccessHeader from "../../components/checkout/OrderSuccessHeader";
import OrderReceipt from "../../components/checkout/OrderReceipt";
import OrderSuccessActions from "../../components/checkout/OrderSuccessActions";

const OrderSuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [order, setOrder] = useState(location.state?.order ?? null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const orderId = order?._id || location.state?.order?._id;

  useEffect(() => {
    if (!orderId) setError("Your confirmation details are unavailable. You can still find placed orders in My Orders.");
  }, [orderId]);

  useEffect(() => {
    if (!orderId) return undefined;
    let active = true;
    const loadOrder = async () => {
      setIsLoading(true);
      setError("");
      try {
        const response = await getMyOrderById(orderId);
        const result = response?.order ?? response?.data?.order ?? response?.data ?? response;
        if (active && result) setOrder(result);
      } catch (err) {
        if (active) setError(err.response?.data?.message || "We couldn't reload your order details. You can still find it in My Orders.");
      } finally { if (active) setIsLoading(false); }
    };
    loadOrder();
    return () => { active = false; };
  }, [orderId]);

  return <main className="min-h-screen bg-(--nc-bg-primary) px-4 py-10 sm:px-6 lg:px-8"><div className="mx-auto max-w-4xl space-y-7">
    {isLoading ? <div className="flex min-h-64 items-center justify-center"><p className="animate-pulse text-sm font-semibold text-(--nc-text-muted)">Loading your order confirmation...</p></div> : order ? <>
      <OrderSuccessHeader order={order} />
      <OrderReceipt order={order} />
      <OrderSuccessActions onViewOrders={() => navigate("/orders")} />
    </> : <section className="rounded-3xl border border-(--nc-border) bg-(--nc-bg-card) p-8 text-center"><Package size={38} className="mx-auto text-(--nc-text-muted)"/><h1 className="mt-4 text-2xl font-black text-(--nc-text-primary)">Confirmation unavailable</h1><p className="mx-auto mt-2 max-w-md text-sm leading-6 text-(--nc-text-muted)">{error || "We couldn't find your order confirmation."}</p><Link to="/orders" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-(--nc-primary) px-5 py-3 text-sm font-extrabold text-[#071521]">View my orders <ArrowRight size={16}/></Link></section>}
  </div></main>;
};
export default OrderSuccessPage;
