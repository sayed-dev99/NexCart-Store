import {
  Heart,
  MapPin,
  Package,
  ShieldCheck,
  UserRound,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";
const items = [
  { label: "Personal details", href: "#personal-information", icon: UserRound },
  { label: "Delivery addresses", href: "#delivery-addresses", icon: MapPin },
  { label: "Account security", href: "#account-security", icon: ShieldCheck },
];
const shortcuts = [
  { label: "Orders", to: "/orders", icon: Package },
  { label: "Wishlist", to: "/wishlist", icon: Heart },
  { label: "Cart", to: "/cart", icon: ShoppingBag },
];
const ProfileSidebar = () => (
  <aside className="h-fit rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-3 lg:sticky lg:top-24">
    <p className="px-3 pb-2 pt-2 text-[10px] font-black uppercase tracking-[.2em] text-(--nc-text-muted)">
      Account menu
    </p>
    <nav aria-label="Profile sections" className="space-y-1">
      {items.map(({ label, href, icon: Icon }) => (
        <a
          key={href}
          href={href}
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-bold text-(--nc-text-secondary) transition hover:bg-(--nc-bg-hover) hover:text-(--nc-primary)"
        >
          <Icon size={16} />
          {label}
        </a>
      ))}
    </nav>
    <div className="my-3 border-t border-(--nc-border)" />
    <p className="px-3 pb-2 text-[10px] font-black uppercase tracking-[.2em] text-(--nc-text-muted)">
      Shopping
    </p>
    <nav className="space-y-1">
      {shortcuts.map(({ label, to, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-xs font-bold text-(--nc-text-secondary) transition hover:bg-(--nc-bg-hover) hover:text-(--nc-primary)"
        >
          <Icon size={16} />
          {label}
        </Link>
      ))}
    </nav>
  </aside>
);
export default ProfileSidebar;
