import { useEffect, useRef, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Link2,
  MessageCircle,
  Share2,
} from "lucide-react";
import { toast } from "react-toastify";

import { MESSAGES } from "../../constants/messages";
import { getProductShareUrl } from "../../utils/productShare";

const ANIMATION_DURATION = 250;

const copyToClipboard = async (value) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = value;
  textArea.setAttribute("readonly", "");
  textArea.style.position = "fixed";
  textArea.style.opacity = "0";

  document.body.appendChild(textArea);
  textArea.select();

  const copied = document.execCommand("copy");
  textArea.remove();

  if (!copied) {
    throw new Error("Clipboard access is unavailable.");
  }
};

const ShareProductButton = ({ product, className = "", size = "md" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  const containerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const productId = String(product?._id ?? product?.id ?? "");
  const productUrl = getProductShareUrl(productId);
  const title = product?.name || "NexCart product";

  // Open the menu and trigger its entrance animation.
  const openMenu = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    setIsVisible(false);
    setIsOpen(true);
  };

  // Close the menu only after its exit animation finishes.
  const closeMenu = () => {
    setIsVisible(false);

    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }

    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      closeTimerRef.current = null;
    }, ANIMATION_DURATION);
  };

  // Trigger entrance animation after mounting.
  useEffect(() => {
    if (!isOpen) return undefined;

    const frameId = window.requestAnimationFrame(() => {
      setIsVisible(true);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isOpen]);

  // Handle outside clicks and Escape key.
  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Clear pending timers when the component unmounts.
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleToggle = () => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const handleCopy = async () => {
    try {
      await copyToClipboard(productUrl);

      setCopied(true);
      toast.success(MESSAGES.SHARE.LINK_COPIED);

      window.setTimeout(() => {
        setCopied(false);
      }, 1400);
    } catch {
      toast.error(MESSAGES.SHARE.LINK_COPY_FAILED);
    }
  };

  const openShareWindow = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
    closeMenu();
  };

  const handleNativeShare = async () => {
    try {
      if (!navigator.share) {
        await handleCopy();
        return;
      }

      await navigator.share({
        title,
        text: title,
        url: productUrl,
      });

      closeMenu();
    } catch (error) {
      if (error?.name !== "AbortError") {
        toast.error(MESSAGES.SHARE.SHARING_FAILED);
      }
    }
  };

  const buttonSize =
    size === "lg" ? "h-12 w-12" : size === "sm" ? "h-9 w-9" : "h-10 w-10";

  const menuItems = [
    {
      label: "Copy link",
      icon: copied ? Check : Copy,
      action: "copy",
    },
    {
      label: "WhatsApp",
      icon: MessageCircle,
      url: `https://wa.me/?text=${encodeURIComponent(`${title} ${productUrl}`)}`,
    },
    {
      label: "Facebook",
      icon: ExternalLink,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`,
    },
    {
      label: "More options",
      icon: Link2,
      action: "native",
    },
  ];

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Share Button */}
      <button
        type="button"
        disabled={!productUrl}
        onClick={handleToggle}
        aria-label="Share product"
        aria-expanded={isOpen}
        title="Share product"
        className={`
          grid ${buttonSize} place-items-center rounded-xl
          border border-[var(--nc-border)]
          bg-[var(--nc-bg-card)]
          text-[var(--nc-text-secondary)]
          transition-all duration-300
          hover:border-[var(--nc-primary)]/50
          hover:text-[var(--nc-primary)]
          hover:shadow-md hover:shadow-[var(--nc-primary)]/10
          active:scale-95
          disabled:cursor-not-allowed disabled:opacity-50
        `}
      >
        <Share2
          size={size === "lg" ? 21 : 18}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-12 scale-110" : "rotate-0 scale-100"
          }`}
        />
      </button>

      {/* Animated Share Menu */}
      {isOpen && (
        <div
          className={`
            absolute right-0 top-full z-30 mt-2 w-48
            origin-top-right
            overflow-hidden rounded-xl
            border border-[var(--nc-border)]
            bg-[var(--nc-bg-card)]
            p-2 shadow-xl
            transition-all duration-250 ease-out
            ${
              isVisible
                ? "translate-y-0 scale-100 opacity-100"
                : "-translate-y-2 scale-95 opacity-0"
            }
          `}
          style={{
            transitionDuration: `${ANIMATION_DURATION}ms`,
          }}
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.action === "copy") handleCopy();
                  else if (item.action === "native") handleNativeShare();
                  else openShareWindow(item.url);
                }}
                className={`
                  flex w-full items-center gap-3
                  rounded-lg px-3 py-2.5
                  text-left text-sm
                  text-[var(--nc-text-primary)]
                  transition-all duration-200
                  hover:bg-[var(--nc-bg-hover)]
                  hover:text-[var(--nc-primary)]
                  active:scale-[0.98]
                  ${
                    isVisible
                      ? "translate-x-0 opacity-100"
                      : "translate-x-2 opacity-0"
                  }
                `}
                style={{
                  transitionDelay: isVisible ? `${index * 35}ms` : "0ms",
                }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ShareProductButton;
