import { Link } from "react-router-dom";
import { Clock3, Package } from "lucide-react";
import { getRecentlyViewed } from "../../utils/recentlyViewed";

const money = (value) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
    minimumFractionDigits: 2,
  }).format(Number(value) || 0);

const RecentlyViewed = () => {
  const products = getRecentlyViewed();

  if (!products.length) return null;

  return (
    <section className="mt-9">
      <div className="mb-4 flex items-center gap-2">
        <Clock3 size={18} className="text-[var(--nc-primary)]" />
        <div>
          <h2 className="font-bold text-[var(--nc-text-primary)]">Recently viewed</h2>
          <p className="text-xs text-[var(--nc-text-muted)]">Products you explored on this device</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {products.map((product) => {
          const price =
            product.discountPrice > 0 && product.discountPrice < product.price
              ? product.discountPrice
              : product.price;

          return (
            <Link
              key={product._id}
              to={`/product/${product._id}`}
              className="group overflow-hidden rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-3 transition hover:border-[var(--nc-primary)]"
            >
              <div className="mb-3 flex h-28 items-center justify-center overflow-hidden rounded-lg bg-[var(--nc-bg-secondary)]">
                {product.image ? (
                  <img src={product.image} alt={product.name} loading="lazy"
                    className="h-full w-full object-contain p-2 transition group-hover:scale-105" />
                ) : <Package className="text-[var(--nc-text-muted)]" size={28} />}
              </div>
              <p className="line-clamp-2 text-sm font-semibold text-[var(--nc-text-primary)]">{product.name}</p>
              <p className="mt-2 text-sm font-bold text-[var(--nc-primary)]">{money(price)}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default RecentlyViewed;
