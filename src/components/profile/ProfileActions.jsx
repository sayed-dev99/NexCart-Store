import { LogOut } from "lucide-react";
const ProfileActions = ({ onLogout, isLoggingOut = false }) => (
  <section className="rounded-2xl border border-rose-400/20 bg-(--nc-bg-card) p-5 sm:p-6">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-sm font-extrabold text-(--nc-text-primary)">
          Ready to leave?
        </h2>
        <p className="mt-1 text-xs text-(--nc-text-muted)">
          You can safely sign out of your NexCart account on this device.
        </p>
      </div>
      <button
        type="button"
        onClick={onLogout}
        disabled={isLoggingOut}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-400/30 px-5 py-3 text-xs font-extrabold text-rose-400 transition hover:bg-rose-400/10 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <LogOut size={15} />
        {isLoggingOut ? "Signing out..." : "Sign out"}
      </button>
    </div>
  </section>
);
export default ProfileActions;
