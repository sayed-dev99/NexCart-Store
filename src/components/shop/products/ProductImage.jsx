import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import { Link } from "react-router-dom";
import "../../../styles/product-gallery.css";

const ProductImage = ({
  images = [],
  name,
  productUrl,
  productState,
  viewTransitionName,
  showThumbnails = false,
  className = "",
}) => {
  const validImages = images.filter((image) => image?.url);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState([]);
  const [direction, setDirection] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const touchStartX = useRef(null);
  const timeoutRef = useRef(null);
  const hasMultipleImages = validImages.length > 1;

  useEffect(() => {
    return () => window.clearTimeout(timeoutRef.current);
  }, []);

  const changeImage = (nextIndex, nextDirection) => {
    if (!hasMultipleImages || isAnimating || nextIndex === activeIndex) {
      return;
    }

    setDirection(nextDirection);
    setActiveIndex(nextIndex);
    setIsAnimating(true);

    window.clearTimeout(timeoutRef.current);

    timeoutRef.current = window.setTimeout(() => {
      setIsAnimating(false);
    }, 420);
  };

  const previous = (event) => {
    event?.preventDefault();
    event?.stopPropagation();

    changeImage(
      (activeIndex - 1 + validImages.length) % validImages.length,
      -1,
    );
  };

  const next = (event) => {
    event?.preventDefault();
    event?.stopPropagation();

    changeImage((activeIndex + 1) % validImages.length, 1);
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const delta = touchStartX.current - event.changedTouches[0].clientX;

    if (Math.abs(delta) > 45) {
      delta > 0 ? next() : previous();
    }

    touchStartX.current = null;
  };

  const current = validImages[activeIndex];
  const failed = failedImages.includes(activeIndex);

  const imageContent =
    current && !failed ? (
      <img
        key={current.url}
        src={current.url}
        alt={`${name} product image ${activeIndex + 1}`}
        draggable="false"
        onError={() => {
          setFailedImages((items) =>
            items.includes(activeIndex) ? items : [...items, activeIndex],
          );
        }}
        className="h-full w-full select-none object-contain p-5 sm:p-8"
      />
    ) : (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-[var(--nc-text-muted)]">
        <ImageOff size={42} strokeWidth={1.4} />
        <span className="text-xs font-medium">Product image unavailable</span>
      </div>
    );

  const imagePanel = (
    <div
      className={`group/gallery relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--nc-bg-secondary)] ${className}`}
      style={viewTransitionName ? { viewTransitionName } : undefined}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0].clientX;
      }}
      onTouchEnd={handleTouchEnd}
    >
      <div
        key={activeIndex}
        className="absolute inset-0 flex items-center justify-center"
        style={{
          animation: isAnimating
            ? `nc-gallery-enter-${direction > 0 ? "next" : "prev"} 420ms cubic-bezier(.22,1,.36,1) both`
            : "none",
        }}
      >
        {imageContent}
      </div>

      {hasMultipleImages && (
        <>
          <button
            type="button"
            onClick={previous}
            disabled={isAnimating}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[var(--nc-border)] bg-[var(--nc-bg-card)]/90 text-[var(--nc-text-primary)] shadow-lg backdrop-blur transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)] disabled:opacity-50"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={next}
            disabled={isAnimating}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-[var(--nc-border)] bg-[var(--nc-bg-card)]/90 text-[var(--nc-text-primary)] shadow-lg backdrop-blur transition hover:border-[var(--nc-primary)] hover:text-[var(--nc-primary)] disabled:opacity-50"
          >
            <ChevronRight size={20} />
          </button>

          <span className="absolute bottom-3 right-3 z-10 rounded-lg border border-[var(--nc-border)] bg-[var(--nc-bg-card)]/90 px-2.5 py-1 text-xs font-semibold tabular-nums text-[var(--nc-text-primary)] backdrop-blur">
            {activeIndex + 1} / {validImages.length}
          </span>
        </>
      )}
    </div>
  );

  return (
    <div className="space-y-3">
      {productUrl ? (
        <Link
          to={productUrl}
          state={productState}
          viewTransition
          aria-label={`View ${name}`}
          className="block"
        >
          {imagePanel}
        </Link>
      ) : (
        imagePanel
      )}

      {showThumbnails && hasMultipleImages && (
        <div className="grid grid-cols-5 gap-2 sm:grid-cols-6">
          {validImages.map((image, index) => (
            <button
              key={image.public_id || image.url}
              type="button"
              onClick={() => changeImage(index, index > activeIndex ? 1 : -1)}
              disabled={isAnimating}
              aria-label={`Show product image ${index + 1}`}
              aria-pressed={activeIndex === index}
              className={`aspect-square overflow-hidden rounded-xl border-2 bg-[var(--nc-bg-secondary)] p-1 transition ${
                activeIndex === index
                  ? "border-[var(--nc-primary)] ring-2 ring-[var(--nc-primary)]/15"
                  : "border-[var(--nc-border)] hover:border-[var(--nc-primary)]/50"
              }`}
            >
              <img
                src={image.url}
                alt=""
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductImage;
