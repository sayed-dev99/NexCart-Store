import { useState } from "react";
import { UserRound } from "lucide-react";

const getInitials = (user, username) =>
  (username || user?.username || user?.email || "")
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

/** Avatar with a deterministic fallback for missing or failed profile images. */
const UserAvatar = ({
  user,
  username,
  avatar,
  userId,
  size = "md",
  className = "",
}) => {
  const imageUrl = avatar || user?.avatar || "";
  const identityKey = `${userId || user?._id || user?.id || user?.email || "account"}:${imageUrl}`;
  const [failedKey, setFailedKey] = useState("");
  const initials = getInitials(user, username);
  const sizeClass =
    size === "lg" ? "h-24 w-24 text-2xl" : size === "sm" ? "h-8 w-8 text-xs" : "h-10 w-10 text-sm";

  const showImage = Boolean(imageUrl) && failedKey !== identityKey;

  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-xl border border-[var(--nc-primary-soft)] bg-[var(--nc-primary-soft)] font-black text-[var(--nc-primary)] shadow-inner ${sizeClass} ${className}`}
    >
      {showImage ? (
        <img
          src={imageUrl}
          alt=""
          className="h-full w-full object-cover"
          onError={() => setFailedKey(identityKey)}
        />
      ) : initials ? (
        initials
      ) : (
        <UserRound size={size === "lg" ? 30 : 18} aria-hidden="true" />
      )}
    </span>
  );
};

export default UserAvatar;
