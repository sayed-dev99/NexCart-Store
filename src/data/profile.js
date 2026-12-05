const STORAGE_PREFIX = "nexcart-profile:";

export const getProfileStorageKey = (user) =>
  `${STORAGE_PREFIX}${user?._id || user?.id || user?.email || "guest"}`;

export const getInitialProfile = (user = {}) => ({
  _id: user._id || user.id || "",
  username: user.username || "",
  email: user.email || "",
  phone: user.phone || "",
  avatar: user.avatar || "",
  role: user.role || "customer",
  isVerified: Boolean(user.isVerified),
  createdAt: user.createdAt || "",
  addresses: Array.isArray(user.addresses) ? user.addresses : [],
  dateOfBirth: user.dateOfBirth || "",
  gender: user.gender || "",
  bio: user.bio || "",
});

export const loadSavedProfile = (user) => {
  const initial = getInitialProfile(user);
  try {
    const saved = JSON.parse(localStorage.getItem(getProfileStorageKey(user)) || "null");
    if (!saved || typeof saved !== "object") return initial;
    // Server-owned identity and verification fields always win over local demo edits.
    return {
      ...initial,
      ...saved,
      _id: initial._id,
      email: initial.email,
      role: initial.role,
      isVerified: initial.isVerified,
      createdAt: initial.createdAt,
    };
  } catch {
    return initial;
  }
};

export const persistProfile = (user, profile) => {
  localStorage.setItem(getProfileStorageKey(user), JSON.stringify({
    username: profile.username,
    phone: profile.phone,
    dateOfBirth: profile.dateOfBirth,
    gender: profile.gender,
    bio: profile.bio,
    avatar: profile.avatar,
    addresses: profile.addresses,
  }));
};

export const formatMemberSince = (date) => {
  if (!date) return "NexCart member";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "NexCart member";
  return `Member since ${parsed.toLocaleDateString(undefined, { month: "long", year: "numeric" })}`;
};

export const getUserInitials = (name = "") =>
  name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() || "").join("") || "NC";
