import { useEffect, useRef, useState } from "react";
import { LogOut, Package, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../../../context/AuthContext";
import { MESSAGES } from "../../../constants/messages";
import UserAvatar from "../../common/UserAvatar";

const ProfileMenu = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef(null);
  const name = user?.username || "My account";

  useEffect(() => {
    if (!isOpen) return undefined;

    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) setIsOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!user) return null;

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success(MESSAGES.AUTH.LOGOUT_SUCCESS);
      setIsOpen(false);
    } catch (error) {
      toast.error(error?.response?.data?.message || MESSAGES.AUTH.LOGOUT_FAILED);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={`Open account menu for ${name}`}
        aria-expanded={isOpen}
        className="group flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-card)] text-[var(--nc-primary)] shadow-sm transition hover:-translate-y-0.5 hover:border-[var(--nc-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nc-primary)]/60"
      >
        <UserAvatar user={user} size="sm" className="rounded-lg" />
        <span className="sr-only">{name}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-3 w-64 origin-top-right rounded-2xl border border-[var(--nc-border)] bg-[var(--nc-bg-elevated)] p-2 text-[var(--nc-text-primary)] shadow-[var(--nc-shadow-lg)] motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95">
          <div className="border-b border-[var(--nc-border)] px-3 py-3">
            <p className="truncate text-sm font-bold">{name}</p>
            {user?.email && (
              <p className="mt-1 truncate text-xs text-[var(--nc-text-muted)]">
                {user.email}
              </p>
            )}
          </div>
          <div className="mt-2 grid gap-1">
            <Link
              to="/profile"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-[var(--nc-primary-soft)] hover:text-[var(--nc-primary)]"
            >
              <UserRound size={17} /> My Profile
            </Link>
            <Link
              to="/orders"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-[var(--nc-primary-soft)] hover:text-[var(--nc-primary)]"
            >
              <Package size={17} /> My Orders
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-rose-500 transition hover:bg-rose-500/10 disabled:opacity-60"
            >
              <LogOut size={17} /> {isLoggingOut ? "Signing out..." : "Logout"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileMenu;
