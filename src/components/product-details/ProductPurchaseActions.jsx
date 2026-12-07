import { ShieldCheck, Truck } from "lucide-react";
import ProductActions from "../common/ProductActions";

const ProductPurchaseActions = ({ product }) => (
  <div className="mt-7 space-y-4">
    <ProductActions product={product} className="flex-col sm:flex-row" />

    <div className="grid gap-3 border-t border-[var(--nc-border)] pt-5 sm:grid-cols-2">
      <div className="flex items-center gap-2 text-xs text-[var(--nc-text-secondary)]">
        <Truck size={17} className="shrink-0 text-[var(--nc-primary)]" />
        Delivery options at checkout
      </div>
      <div className="flex items-center gap-2 text-xs text-[var(--nc-text-secondary)]">
        <ShieldCheck size={17} className="shrink-0 text-[var(--nc-primary)]" />
        Secure checkout
      </div>
    </div>
  </div>
);

export default ProductPurchaseActions;
