import { Camera } from "lucide-react";
import { getUserInitials } from "../../data/profile";

const ProfileAvatar = ({
  username,
  avatar,
  onAvatarChange,
  editable = false,
}) => {
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      event.target.value = "";
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onAvatarChange?.(reader.result);
    reader.onerror = () =>
      event.target.setCustomValidity("Unable to read image");
    reader.readAsDataURL(file);
    event.target.value = "";
  };

  return (
    <div className="relative h-24 w-24 shrink-0">
      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border-4 border-(--nc-bg-card) bg-(--nc-primary-soft) text-2xl font-black text-(--nc-primary) shadow-lg ring-1 ring-(--nc-border)">
        {avatar ? (
          <img
            src={avatar}
            alt={`${username || "User"} avatar`}
            className="h-full w-full object-cover"
          />
        ) : (
          getUserInitials(username)
        )}
      </div>
      {editable && (
        <label
          title="Change profile picture"
          className="absolute bottom-0 right-0 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-(--nc-bg-card) bg-(--nc-primary) text-[#071521] shadow-lg transition hover:scale-110"
        >
          <Camera size={16} />
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={handleFileChange}
            aria-label="Upload profile picture"
          />
        </label>
      )}
    </div>
  );
};
export default ProfileAvatar;
