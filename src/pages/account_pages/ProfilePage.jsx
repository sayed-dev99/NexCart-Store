import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Heart,
  MapPin,
  Package,
  ShoppingBag,
  Sparkles,
  WalletCards,
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import useOrders from "../../hooks/useOrders";
import {
  formatCurrency,
  formatDate,
  getOrderId,
} from "../../utils/orderHelpers";
import OrderStatusBadge from "../../components/orders/OrderStatusBadge";
import { ROUTES } from "../../routes/routePaths";
import { formatMemberSince } from "../../data/profile";

import ProfileAvatar from "../../components/profile/ProfileAvatar";
import ProfileContent from "../../components/profile/ProfileContent";
import ProfileSidebar from "../../components/profile/ProfileSidebar";

import "../../styles/profile-toasts.css";

const getErrorMessage = (error) => {
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  if (error.response?.status === 401) {
    return "Your session has expired. Please sign in again.";
  }

  if (error.response?.status === 403) {
    return "You don't have permission to update this profile.";
  }

  if (error.response?.status >= 500) {
    return "Our server encountered a problem. Please try again later.";
  }

  if (!error.response) {
    return "Unable to reach the server. Check your internet connection.";
  }

  return error.message || "Something went wrong. Please try again.";
};

const ProfilePage = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const { orders, total, loading, error, retry } = useOrders();

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isEditingAvatar, setIsEditingAvatar] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [isSavingAvatar, setIsSavingAvatar] = useState(false);

  // AuthContext is now the single source of truth.
  // No localStorage profile copy and no separate profile state.
  const profile = useMemo(
    () => ({
      ...user,
      username: user?.username || "",
      email: user?.email || "",
      phone: user?.phone || "",
      avatar: user?.avatar || "",
      role: user?.role || "customer",
      addresses: user?.addresses || [],
      isVerified: Boolean(user?.isVerified),
    }),
    [user],
  );

  const recentOrders = orders.slice(0, 3);

  const recentTotal = recentOrders
    .filter((order) =>
      !["cancelled", "returned"].includes(order.status?.toLowerCase())
    )
    .reduce(
      (sum, order) => sum + (Number(order.totalPrice) || 0),
      0
    );

  /**
   * Update the actual customer profile through the API.
   *
   * Supported by PATCH /users/:id:
   * - username
   * - phone
   *
   * The AuthContext updates its user state using the
   * user object returned by the backend.
   */
  const handleAvatarSave = async () => {
    if (isSavingAvatar) return;

    const value = avatarUrl.trim();

    try {
      const parsedUrl = new URL(value);

      if (parsedUrl.protocol !== "https:") {
        throw new Error("Invalid image URL");
      }
    } catch {
      toast.error("Please enter a valid HTTPS image URL.");
      return;
    }

    setIsSavingAvatar(true);

    try {
      await updateProfile({ avatar: value });
      toast.success("Profile picture updated successfully.");
      setIsEditingAvatar(false);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSavingAvatar(false);
    }
  };

  const handleProfileSave = async (updates) => {
    try {
      const payload = {
        username: updates.username?.trim(),
        phone: updates.phone?.trim() || "",
      };

      if (payload.phone.length < 7) {
        toast.error("Phone number must be at least 7 characters.");
        return false;
      }

      // Avoid sending unchanged information.
      const changedFields = Object.fromEntries(
        Object.entries(payload).filter(
          ([key, value]) => value !== profile[key],
        ),
      );

      if (Object.keys(changedFields).length === 0) {
        toast.info("Your profile is already up to date.");
        return false;
      }

      const response = await updateProfile(changedFields);

      toast.success(
        response.message || "Your profile has been updated successfully!",
        {
          className: "nexcart-toast nexcart-toast--success",
        },
      );

      return true;
    } catch (error) {
      console.error("Profile update failed:", error);

      toast.error(getErrorMessage(error), {
        className: "nexcart-toast nexcart-toast--error",
      });

      return false;
    }
  };

  /**
   * Address editing is not connected yet.
   *
   * PATCH /users/:id does not accept addresses.
   * We must not display a fake successful save.
   */
  const handleAddressesChange = () => {
    toast.warning(
      "Address management isn't connected to the API yet. Your saved addresses haven't been changed.",
      {
        className: "nexcart-toast nexcart-toast--error",
      },
    );
  };

  /**
   * Sign out the current customer.
   */
  const handleLogout = async () => {
    if (isLoggingOut) return;

    try {
      setIsLoggingOut(true);

      await logout();

      toast.success("You've safely signed out. See you again soon!", {
        className: "nexcart-toast nexcart-toast--success",
      });

      navigate(ROUTES.AUTH.LOGIN, { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);

      toast.error(
        error.response?.data?.message ||
          "We couldn't sign you out. Please try again.",
        {
          className: "nexcart-toast nexcart-toast--error",
        },
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  const quickLinks = [
    {
      label: "My Orders",
      description: "Track your purchases",
      to: "/orders",
      icon: Package,
    },
    {
      label: "My Wishlist",
      description: "Your saved favourites",
      to: "/wishlist",
      icon: Heart,
    },
    {
      label: "Shopping Cart",
      description: "Pick up where you left off",
      to: "/cart",
      icon: ShoppingBag,
    },
  ];

  return (
    <main className="min-h-screen bg-(--nc-bg-primary) px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-7">
        {/* Page heading */}
        <header className="flex flex-col justify-between gap-4 border-b border-(--nc-border) pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.24em] text-(--nc-primary)">
              <Sparkles size={14} />
              Your NexCart space
            </p>

            <h1 className="text-3xl font-black tracking-tight text-(--nc-text-primary) sm:text-4xl">
              My Account
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-(--nc-text-secondary)">
              Everything about your shopping life, together in one place.
            </p>
          </div>

          <p className="text-xs font-medium text-(--nc-text-muted)">
            {formatMemberSince(profile.createdAt)}
          </p>
        </header>

        {/* Profile overview */}
        <section className="relative overflow-hidden rounded-3xl border border-(--nc-border) bg-(--nc-bg-card) p-5 shadow-xl shadow-black/10 sm:p-7">
          <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full bg-(--nc-primary-soft) blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex flex-col items-center gap-2">
              <ProfileAvatar
                username={profile.username}
                avatar={profile.avatar}
                editable={false}
              />

              <button
                type="button"
                disabled={isSavingAvatar}
                onClick={() => {
                  setAvatarUrl(profile.avatar || "");
                  setIsEditingAvatar(true);
                }}
                className="text-xs font-bold text-(--nc-primary) hover:underline disabled:opacity-50"
              >
                Change photo
              </button>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-extrabold text-(--nc-text-primary)">
                  {profile.username || "Welcome to NexCart"}
                </h2>

                {profile.isVerified ? (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-bold text-emerald-400">
                    <BadgeCheck size={14} />
                    Verified account
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--nc-profile-warning-border)] bg-[var(--nc-profile-warning-bg)] px-2.5 py-1 text-[11px] font-bold text-[var(--nc-profile-warning-text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--nc-profile-warning-text)]" />
                    Verification pending
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-(--nc-text-secondary)">
                {profile.email}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg bg-(--nc-primary-soft) px-3 py-1.5 text-xs font-bold capitalize text-(--nc-primary)">
                  {profile.role}
                </span>

                <span className="rounded-lg border border-(--nc-border) px-3 py-1.5 text-xs text-(--nc-text-muted)">
                  {profile.addresses.length} saved addresses
                </span>
              </div>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-(--nc-primary) px-5 py-3 text-sm font-extrabold text-[#071521] transition hover:brightness-110"
            >
              Explore Shop
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>

        {isEditingAvatar && (
          <section className="rounded-3xl border border-(--nc-border) bg-(--nc-bg-card) p-5 sm:p-7">
            <h2 className="text-lg font-extrabold text-(--nc-text-primary)">
              Update profile picture
            </h2>

            <label
              htmlFor="avatar-url"
              className="mt-4 block text-sm font-bold text-(--nc-text-secondary)"
            >
              Image URL
            </label>

            <input
              id="avatar-url"
              type="url"
              value={avatarUrl}
              onChange={(event) => setAvatarUrl(event.target.value)}
              placeholder="https://example.com/avatar.png"
              disabled={isSavingAvatar}
              className="mt-2 w-full rounded-xl border border-(--nc-border) bg-(--nc-bg-card) p-3 text-(--nc-text-primary)"
            />

            <p className="mt-2 text-xs text-(--nc-text-muted)">
              Enter a valid HTTPS image URL.
            </p>

            <div className="mt-4 flex justify-end gap-3">
              <button
                type="button"
                disabled={isSavingAvatar}
                onClick={() => setIsEditingAvatar(false)}
                className="rounded-xl border border-(--nc-border) px-5 py-3 text-sm text-(--nc-text-secondary)"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isSavingAvatar}
                onClick={handleAvatarSave}
                className="rounded-xl bg-(--nc-primary) px-5 py-3 text-sm font-bold text-[#071521] disabled:opacity-50"
              >
                {isSavingAvatar ? "Saving..." : "Save photo"}
              </button>
            </div>
          </section>
        )}

        {/* Shopping statistics */}
        <section
          className="grid gap-3 sm:grid-cols-3"
          aria-label="Shopping summary"
        >
          <StatCard
            icon={Package}
            label="Orders placed"
            value={loading || error ? "—" : total}
            note="Your order history"
            tone="cyan"
          />

          <StatCard
            icon={WalletCards}
            label="Recent order total"
            value={loading || error ? "—" : formatCurrency(recentTotal)}
            note="Latest 3 orders, excluding cancelled and returned"
            tone="violet"
          />

          <StatCard
            icon={MapPin}
            label="Delivery addresses"
            value={profile.addresses.length}
            note="Saved in your account"
            tone="green"
          />
        </section>

        {/* Sidebar and account content */}
        <div className="grid items-start gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          <ProfileSidebar />

          <div className="min-w-0 space-y-6">
            {/* Shopping shortcuts */}
            <section className="rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-(--nc-primary)">
                    Your shortcuts
                  </p>

                  <h2 className="mt-1 text-lg font-extrabold text-(--nc-text-primary)">
                    Jump back in
                  </h2>
                </div>

                <ArrowRight size={18} className="text-(--nc-text-muted)" />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {quickLinks.map(({ label, description, to, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    className="group rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) p-4 transition hover:-translate-y-0.5 hover:border-(--nc-primary)"
                  >
                    <Icon size={19} className="text-(--nc-primary)" />

                    <p className="mt-3 text-sm font-bold text-(--nc-text-primary)">
                      {label}
                    </p>

                    <p className="mt-1 text-xs text-(--nc-text-muted)">
                      {description}
                    </p>

                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-(--nc-primary)">
                      Open
                      <ArrowUpRight size={13} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Recent orders preview */}
            <section className="rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[.2em] text-(--nc-primary)">
                    Purchase timeline
                  </p>

                  <h2 className="mt-1 text-lg font-extrabold text-(--nc-text-primary)">
                    Recent orders
                  </h2>
                </div>

                <Link
                  to="/orders"
                  className="text-xs font-bold text-(--nc-primary) hover:underline"
                >
                  View all orders
                </Link>
              </div>

              <div className="divide-y divide-(--nc-border)">
                {loading && (
                  <p role="status" className="py-5 text-sm text-(--nc-text-muted)">
                    Loading your orders...
                  </p>
                )}

                {!loading && error && (
                  <div role="alert" className="py-4">
                    <p className="text-sm text-red-500">{error}</p>
                    <button
                      type="button"
                      onClick={retry}
                      className="mt-2 text-sm font-bold text-(--nc-primary)"
                    >
                      Try again
                    </button>
                  </div>
                )}

                {!loading && !error && recentOrders.length === 0 && (
                  <div className="py-6 text-center">
                    <Package size={28} className="mx-auto mb-3 text-(--nc-text-muted)" />
                    <p className="text-sm text-(--nc-text-muted)">
                      You haven't placed any orders yet.
                    </p>
                  </div>
                )}

                {!loading && !error && recentOrders.map((order) => (
                  <div
                    key={order._id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-bold text-(--nc-text-primary)">
                        {getOrderId(order._id)}
                      </p>

                      <p className="mt-1 text-xs text-(--nc-text-muted)">
                        {formatDate(order.createdAt)}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <OrderStatusBadge status={order.status} />

                      <span className="min-w-20 text-right text-sm font-extrabold text-(--nc-text-primary)">
                        {formatCurrency(order.totalPrice)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              
            </section>

            {/* Profile settings */}
            <ProfileContent
              profile={profile}
              onProfileSave={handleProfileSave}
              onAddressesChange={handleAddressesChange}
              onLogout={handleLogout}
              isLoggingOut={isLoggingOut}
            />
          </div>
        </div>
      </div>
    </main>
  );
};

/**
 * Reusable shopping statistic card.
 */
const StatCard = ({ icon: Icon, label, value, note, tone }) => {
  const tones = {
    cyan: "bg-cyan-400/10 text-cyan-300",
    violet: "bg-violet-400/10 text-violet-300",
    green: "bg-emerald-400/10 text-emerald-300",
  };

  return (
    <div className="rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[tone]}`}
        >
          <Icon size={19} />
        </span>

        <span className="text-[10px] font-bold uppercase tracking-wider text-(--nc-text-muted)">
          Overview
        </span>
      </div>

      <p className="mt-4 text-xs font-semibold text-(--nc-text-muted)">
        {label}
      </p>

      <p className="mt-1 text-2xl font-black text-(--nc-text-primary)">
        {value}
      </p>

      <p className="mt-1 text-[10px] text-(--nc-text-muted)">{note}</p>
    </div>
  );
};

export default ProfilePage;
