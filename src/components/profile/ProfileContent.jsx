import PersonalInfoSection from "./PersonalInfoSection";
import AddressSection from "./AddressSection";
import AccountSecurity from "./AccountSecurity";
import ProfileActions from "./ProfileActions";
const ProfileContent = ({
  profile,
  onProfileSave,
  onAddressesChange,
  onLogout,
  isLoggingOut,
}) => (
  <div className="min-w-0 space-y-5">
    <PersonalInfoSection profile={profile} onSave={onProfileSave} />
    <AddressSection userId={profile._id} addresses={profile.addresses || []} />
    <AccountSecurity isVerified={profile.isVerified} />
    <ProfileActions onLogout={onLogout} isLoggingOut={isLoggingOut} />
  </div>
);
export default ProfileContent;
