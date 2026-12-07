import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, PackageSearch } from "lucide-react";

import { getProductById } from "../../api/products";
import { MESSAGES } from "../../constants/messages";

import ProductImage from "../../components/shop/products/ProductImage";
import ProductInfo from "../../components/product-details/ProductInfo";
import ProductPurchaseActions from "../../components/product-details/ProductPurchaseActions";
import ProductDetailsSkeleton from "../../components/product-details/ProductDetailsSkeleton";
import ProductReviews from "../../components/reviews/ProductReviews";

import "../../styles/product-transitions.css";

const ProductDetailsPage = () => {
  const { productId } = useParams();
  const location = useLocation();

  // Use the product passed from ProductCard for immediate rendering.
  const initialProduct = location.state?.product;

  const cachedProduct =
    initialProduct && String(initialProduct._id) === String(productId)
      ? initialProduct
      : null;

  const [product, setProduct] = useState(cachedProduct);
  const [isLoading, setIsLoading] = useState(!cachedProduct);
  const [error, setError] = useState(null);

  // Shared transition identities.
  const productTransitionName = `product-card-${productId}`;
  const imageTransitionName = `product-image-${productId}`;

  useEffect(() => {
    let active = true;

    const loadProduct = async () => {
      if (!product) {
        setIsLoading(true);
      }

      setError(null);

      try {
        const response = await getProductById(productId);

        const data =
          response?.product ??
          response?.data?.product ??
          response?.data ??
          response;

        if (!data?._id) {
          throw new Error("Product response did not contain a product.");
        }

        if (active) {
          setProduct(data);
        }
      } catch {
        if (active && !product) {
          setError(
            MESSAGES.PRODUCT?.LOAD_FAILED || "Unable to load this product.",
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    loadProduct();

    return () => {
      active = false;
    };

    // Fetch again when the product ID changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId]);

  if (isLoading && !product) {
    return <ProductDetailsSkeleton />;
  }

  if (error || !product) {
    return (
      <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
        <PackageSearch size={48} className="text-[var(--nc-text-muted)]" />

        <h1 className="mt-5 text-2xl font-black text-[var(--nc-text-primary)]">
          We couldn't find this product
        </h1>

        <p className="mt-2 max-w-md text-sm text-[var(--nc-text-secondary)]">
          {error ||
            "This product may have been removed or is no longer available."}
        </p>

        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[var(--nc-primary)] px-5 py-3 text-sm font-bold text-white transition hover:brightness-110"
        >
          <ArrowLeft size={16} />
          Back to shop
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--nc-bg-primary)] px-4 py-7 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav className="mb-7 flex items-center gap-2 text-sm text-[var(--nc-text-muted)]">
          <Link to="/" className="transition hover:text-[var(--nc-primary)]">
            Home
          </Link>

          <span>/</span>

          <Link
            to="/shop"
            className="transition hover:text-[var(--nc-primary)]"
          >
            Shop
          </Link>

          <span>/</span>

          <span className="max-w-[180px] truncate font-semibold text-[var(--nc-text-primary)]">
            {product.name}
          </span>
        </nav>

        {/* Product details */}
        <section
          className="grid items-start gap-7 rounded-2xl lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-10"
          style={{
            viewTransitionName: productTransitionName,
          }}
        >
          {/* Product gallery */}
          <div className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-3 sm:p-4">
            <ProductImage
              images={product.images || []}
              name={product.name}
              showThumbnails
              viewTransitionName={imageTransitionName}
            />

            {/* Product metadata */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--nc-border)] pt-4">
              <div className="rounded-xl bg-[var(--nc-bg-secondary)] p-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--nc-text-muted)]">
                  Category
                </p>

                <p className="mt-1 truncate text-sm font-semibold text-[var(--nc-text-primary)]">
                  {product.category || "General"}
                </p>
              </div>

              <div className="rounded-xl bg-[var(--nc-bg-secondary)] p-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--nc-text-muted)]">
                  SKU / Product ID
                </p>

                <p
                  className="mt-1 truncate text-xs font-semibold text-[var(--nc-text-primary)]"
                  title={product._id}
                >
                  {product._id}
                </p>
              </div>
            </div>
          </div>

          {/* Product information and purchase actions */}
          <div className="rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] p-5 sm:p-7">
            <ProductInfo product={product} />

            <ProductPurchaseActions product={product} />
          </div>
        </section>

        {/* Product reviews */}
        <ProductReviews productId={product._id} />
      </div>
    </main>
  );
};

export default ProductDetailsPage;
