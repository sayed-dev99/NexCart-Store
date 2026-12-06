import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

const FlyingProductContext = createContext(null);

const ANIMATION_DURATION = 850;

const FlyingImage = ({ animation, onComplete }) => {
  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;

    if (!imageElement) return undefined;

    const target = document.querySelector(
      `[data-fly-target="${animation.target}"]`,
    );

    if (!target) {
      onComplete();
      return undefined;
    }

    const start = animation.start;
    const end = target.getBoundingClientRect();

    const startX = start.left + start.width / 2;
    const startY = start.top + start.height / 2;
    const endX = end.left + end.width / 2;
    const endY = end.top + end.height / 2;

    const deltaX = endX - startX;
    const deltaY = endY - startY;

    // Curve the path upward so the movement is clearly visible.
    const controlX = (startX + endX) / 2 - 65;
    const controlY = Math.min(startY, endY) - 190;

    const targetScale = 0.16;
    const frameCount = 12;
    const keyframes = [];

    for (let index = 0; index <= frameCount; index += 1) {
      const t = index / frameCount;
      const inverse = 1 - t;

      // Quadratic Bézier curve.
      const x =
        inverse * inverse * startX + 2 * inverse * t * controlX + t * t * endX;

      const y =
        inverse * inverse * startY + 2 * inverse * t * controlY + t * t * endY;

      const scale = 1 - (1 - targetScale) * t;

      keyframes.push({
        transform: `translate3d(${x - startX}px, ${y - startY}px, 0) scale(${scale})`,
        opacity: t > 0.88 ? 1 - (t - 0.88) / 0.12 : 1,
        offset: t,
      });
    }

    const flyingAnimation = imageElement.animate(keyframes, {
      duration: ANIMATION_DURATION,
      easing: "linear",
      fill: "forwards",
    });

    flyingAnimation.onfinish = () => {
      // Give the destination icon a satisfying arrival reaction.
      target.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.22)" },
          { transform: "scale(0.94)" },
          { transform: "scale(1.08)" },
          { transform: "scale(1)" },
        ],
        {
          duration: 450,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );

      onComplete();
    };

    return () => {
      flyingAnimation.cancel();
    };
  }, [animation, onComplete]);

  const isWishlist = animation.target === "wishlist";

  return (
    <div
      ref={imageRef}
      className="pointer-events-none fixed z-[99999] overflow-hidden rounded-xl border-2"
      style={{
        left: animation.start.left,
        top: animation.start.top,
        width: animation.start.width,
        height: animation.start.height,
        borderColor: isWishlist ? "#F43F5E" : "#00B8DB",
        boxShadow: isWishlist
          ? "0 0 30px rgba(244, 63, 94, 0.55)"
          : "0 0 30px rgba(0, 184, 219, 0.55)",
        willChange: "transform, opacity",
      }}
    >
      <img
        src={animation.image}
        alt=""
        draggable="false"
        className="h-full w-full select-none object-cover"
      />
    </div>
  );
};

export const FlyingProductProvider = ({ children }) => {
  const [animation, setAnimation] = useState(null);

  const flyProduct = useCallback(({ source, image, target }) => {
    if (!source || !image || !target) return;

    const start = source.getBoundingClientRect();

    if (!start.width || !start.height) return;

    setAnimation({
      id: `${Date.now()}-${Math.random()}`,
      start: {
        left: start.left,
        top: start.top,
        width: start.width,
        height: start.height,
      },
      image,
      target,
    });
  }, []);

  const handleComplete = useCallback(() => {
    setAnimation(null);
  }, []);

  return (
    <FlyingProductContext.Provider value={{ flyProduct }}>
      {children}

      {animation &&
        createPortal(
          <FlyingImage
            key={animation.id}
            animation={animation}
            onComplete={handleComplete}
          />,
          document.body,
        )}
    </FlyingProductContext.Provider>
  );
};

export const useFlyingProduct = () => {
  const context = useContext(FlyingProductContext);

  if (!context) {
    throw new Error(
      "useFlyingProduct must be used inside FlyingProductProvider.",
    );
  }

  return context;
};
