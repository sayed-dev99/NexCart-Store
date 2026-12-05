import { MapPin, ShieldCheck, UserRound } from "lucide-react";
import ProfileHeader from "./ProfileHeader";

const Stat = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3 rounded-xl border border-(--nc-border) bg-(--nc-bg-card) p-4">
    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-(--nc-primary-soft) text-(--nc-primary)">
      <Icon size={19} />
    </div>
    <div>
      <p className="text-xs text-(--nc-text-muted)">{label}</p>
      <p className="text-lg font-bold text-(--nc-text-primary)">{value}</p>
    </div>
  </div>
);

const ProfileOverview = ({ profile, onAvatarChange }) => (
  <div className="space-y-4">
    <ProfileHeader profile={profile} onAvatarChange={onAvatarChange} />
    <div className="grid gap-3 sm:grid-cols-3">
      <Stat
        icon={UserRound}
        label="Account type"
        value={profile.role || "Customer"}
      />
      <Stat
        icon={MapPin}
        label="Saved addresses"
        value={profile.addresses?.length || 0}
      />
      <Stat
        icon={ShieldCheck}
        label="Verification"
        value={profile.isVerified ? "Verified" : "Pending"}
      />
    </div>
  </div>
);
export default ProfileOverview;
