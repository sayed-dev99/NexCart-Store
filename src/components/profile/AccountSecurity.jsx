import { ArrowRight, KeyRound, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import ChangePasswordForm from "./ChangePasswordForm";
const AccountSecurity = () => {
  const { user } = useAuth();
  const [showForm, setShowForm] = useState(false);
  return (
    <section
      id="account-security"
      className="scroll-mt-24 rounded-2xl border border-(--nc-border) bg-(--nc-bg-card) p-5 sm:p-6"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
          <ShieldCheck size={19} />
        </span>
        <div>
          <h2 className="font-extrabold text-(--nc-text-primary)">
            Account security
          </h2>
          <p className="mt-0.5 text-xs text-(--nc-text-muted)">
            Your account protection and sign-in settings
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-4 rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-(--nc-primary-soft) text-(--nc-primary)">
            <KeyRound size={18} />
          </span>
          <div>
            <p className="text-sm font-bold text-(--nc-text-primary)">
              Password & sign-in
            </p>
            <p className="mt-1 text-xs text-(--nc-text-muted)">
              Refresh your password to keep your account protected.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowForm(true)}
          disabled={showForm}
          aria-expanded={showForm}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-(--nc-border) px-4 py-2.5 text-xs font-extrabold text-(--nc-text-primary) transition hover:border-(--nc-primary) hover:text-(--nc-primary)"
        >
          Reset password <ArrowRight size={14} />
        </button>
      </div>
      {showForm && <ChangePasswordForm key={user?.email || "anonymous"} email={user?.email || ""} onCancel={() => setShowForm(false)} />}
    </section>
  );
};
export default AccountSecurity;
