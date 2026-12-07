import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { useCart } from "../../context/CartContext";
import ConfirmWishlistAction from "../../components/wishlist/ConfirmWishlistAction";
import { moveWishlistProduct } from "../../utils/moveWishlistProduct";
import { Heart, RefreshCw, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

import { MESSAGES } from "../../constants/messages";
import { useWishlist } from "../../context/WishlistContext";
import WishlistCard from "../../components/wishlist/WishlistCard";

const WishlistSkeleton = () => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {[1, 2, 3, 4].map((item) => (
      <div
        key={item}
        className="overflow-hidden rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-2"
      >
        <div className="aspect-[4/3] animate-pulse rounded-xl bg-[var(--nc-bg-secondary)]" />
        <div className="space-y-3 p-4">
          <div className="h-5 w-4/5 animate-pulse rounded bg-[var(--nc-bg-secondary)]" />
          <div className="h-4 w-1/3 animate-pulse rounded bg-[var(--nc-bg-secondary)]" />
          <div className="h-12 animate-pulse rounded-xl bg-[var(--nc-bg-secondary)]" />
        </div>
      </div>
    ))}
  </div>
);

const WishlistPage = () => {
  const { products, wishlistCount, isLoading, error, refreshWishlist, clearWishlist, removeFromWishlist, pendingIds } =
    useWishlist();
  const { addToCart } = useCart();
  const [confirmation, setConfirmation] = useState(null);
  const [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const addedToCart = useRef(new Set());

  const confirmAction = async () => {
    if (lock.current || pendingIds.length || !confirmation) return;
    lock.current = true;
    setBusy(true);
    try {
      if (confirmation.type === "clear") {
        await clearWishlist();
      } else if (confirmation.type === "remove") {
        await removeFromWishlist(confirmation.product._id || confirmation.product.id);
      } else {
        const result = await moveWishlistProduct({
          product: confirmation.product, addToCart, removeFromWishlist,
          addedIds: addedToCart.current,
        });
        if (result === "remove-failed") {
          toast.info("Added to cart, but could not remove from wishlist. Retry Move to cart to finish without adding again.");
        }
      }
    } catch {
      toast.error("Could not complete the action. Please try again.");
    } finally {
      lock.current = false;
      setBusy(false);
      setConfirmation(null);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--nc-border)] pb-6">
          <div>
            <div className="flex items-center gap-3 text-[var(--nc-primary)]">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--nc-primary-soft)]">
                <Heart size={21} fill="currentColor" />
              </span>
              <p className="text-xs font-black uppercase tracking-[0.22em]">
                Saved for later
              </p>
            </div>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-[var(--nc-text-primary)] sm:text-4xl">
              My Wishlist
            </h1>
            <p className="mt-2 text-sm text-[var(--nc-text-secondary)]">
              {wishlistCount
                ? `${wishlistCount} ${wishlistCount === 1 ? "product" : "products"} waiting for you.`
                : "Keep the products you love close."}
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-[var(--nc-primary)]/15 transition hover:brightness-110"
          >
            <ShoppingBag size={17} /> Continue shopping
          </Link>
        </header>

        {wishlistCount > 0 && (
          <button type="button" disabled={busy || isLoading || pendingIds.length > 0}
            onClick={() => setConfirmation({ type: "clear" })}
            className="mb-5 rounded-xl border border-rose-400 px-4 py-3 font-bold text-rose-500 disabled:opacity-50">
            Clear wishlist
          </button>
        )}
        {confirmation && <ConfirmWishlistAction
          busy={busy}
          title={confirmation.type === "clear" ? "Clear wishlist?" : confirmation.type === "move" ? "Move to cart?" : "Remove product?"}
          message={confirmation.type === "clear" ? "All saved products will be removed from your wishlist." : confirmation.type === "move" ? "Add one to your cart, then remove it from your wishlist." : "This product will be removed from your wishlist."}
          onCancel={() => { if (!lock.current) setConfirmation(null); }}
          onConfirm={confirmAction}
        />}
        {isLoading ? (
          <WishlistSkeleton />
        ) : error ? (
          <section className="rounded-2xl border border-rose-500/20 bg-rose-500/5 px-6 py-14 text-center">
            <Heart size={38} className="mx-auto text-rose-400" />
            <h2 className="mt-4 text-xl font-black text-[var(--nc-text-primary)]">
              {MESSAGES.WISHLIST.LOAD_FAILED}
            </h2>
            <p className="mt-2 text-sm text-[var(--nc-text-secondary)]">{error}</p>
            <button
              type="button"
              onClick={() => refreshWishlist().catch(() => {})}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--nc-border)] px-4 py-3 text-sm font-bold text-[var(--nc-text-primary)] transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)]"
            >
              <RefreshCw size={16} /> Try again
            </button>
          </section>
        ) : products.length === 0 ? (
          <section className="rounded-3xl border border-dashed border-[var(--nc-border)] bg-[var(--nc-bg-card)] px-6 py-20 text-center shadow-sm">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-[var(--nc-primary-soft)] text-[var(--nc-primary)]">
              <Heart size={38} />
            </span>
            <h2 className="mt-6 text-2xl font-black text-[var(--nc-text-primary)]">
              Your wishlist is waiting
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--nc-text-secondary)]">
              Save something special while you browse, and it will be ready whenever you are.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-5 py-3 text-sm font-bold text-white transition hover:brightness-110"
            >
              <ShoppingBag size={17} /> Explore the shop
            </Link>
          </section>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <WishlistCard
                key={product._id || product.id}
                product={product}
                disabled={busy || pendingIds.length > 0}
                onRemove={() => setConfirmation({ type: "remove", product })}
                onMove={() => setConfirmation({ type: "move", product })}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default WishlistPage;
