import { useState } from "react";
import { Pencil, Save, UserRound, X } from "lucide-react";
import ProfileField from "./ProfileField";

const PersonalInfoSection = ({ profile, onSave }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);
  const [previousProfile, setPreviousProfile] = useState(profile);
  if (profile !== previousProfile) {
    setPreviousProfile(profile);
    setFormData(profile);
  }

  const handleChange = (event) =>
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  const handleSave = async () => {
    if (!formData.username?.trim()) return;

    const success = await onSave({
      username: formData.username.trim(),
      phone: formData.phone?.trim() || "",
    });

    if (success) {
      setIsEditing(false);
    }
  };

  return (
    <section
      id="personal-information"
      className="scroll-mt-24 rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-5 sm:p-6"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-(--nc-primary-soft) text-(--nc-primary)">
            <UserRound size={19} />
          </span>
          <div>
            <h2 className="font-extrabold text-(--nc-text-primary)">
              Personal information
            </h2>
            <p className="mt-0.5 text-xs text-(--nc-text-muted)">
              Your details and how we can reach you
            </p>
          </div>
        </div>
        {!isEditing && (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-(--nc-border) px-3 py-2 text-xs font-bold text-(--nc-text-secondary) transition hover:border-(--nc-primary) hover:text-(--nc-primary)"
          >
            <Pencil size={14} /> Edit details
          </button>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <ProfileField
          label="Display name"
          name="username"
          value={formData.username}
          onChange={handleChange}
          disabled={!isEditing}
          required
        />
        <ProfileField
          label="Email address"
          name="email"
          value={profile.email}
          disabled
          type="email"
        />
        <ProfileField
          label="Phone number"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          disabled={!isEditing}
          placeholder="Add your phone number"
        />
        <ProfileField
          label="Date of birth"
          name="dateOfBirth"
          type="date"
          value={formData.dateOfBirth}
          onChange={handleChange}
          disabled={!isEditing}
        />
        <div className="space-y-2">
          <label
            htmlFor="gender"
            className="block text-xs font-bold tracking-wide text-(--nc-text-secondary)"
          >
            Gender
          </label>
          <select
            id="gender"
            name="gender"
            value={formData.gender || ""}
            onChange={handleChange}
            disabled={!isEditing}
            className="w-full rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) px-4 py-3 text-sm text-(--nc-text-primary) outline-none focus:border-(--nc-primary) disabled:opacity-65"
          >
            <option value="">Prefer not to say</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <ProfileField
            label="About you"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="A short introduction..."
            multiline
          />
        </div>
      </div>
      {isEditing && (
        <div className="mt-6 flex justify-end gap-2 border-t border-(--nc-border) pt-5">
          <button
            type="button"
            onClick={() => {
              setFormData(profile);
              setIsEditing(false);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-(--nc-border) px-4 py-2.5 text-xs font-bold text-(--nc-text-secondary)"
          >
            <X size={15} /> Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={!formData.username?.trim()}
            className="inline-flex items-center gap-2 rounded-xl bg-(--nc-primary) px-4 py-2.5 text-xs font-extrabold text-[#071521] transition hover:brightness-110 disabled:opacity-50"
          >
            <Save size={15} /> Save changes
          </button>
        </div>
      )}
      <p className="mt-4 text-[10px] leading-5 text-(--nc-text-muted)">
        Email and verification status are managed by your account server and
        can’t be changed here.
      </p>
    </section>
  );
};
export default PersonalInfoSection;
