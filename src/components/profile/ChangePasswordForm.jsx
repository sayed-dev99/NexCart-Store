import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { resetPassword, sendPasswordResetOtp } from "../../api/auth";
import { useAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../routes/routePaths";

const fieldClass = "mt-2 w-full rounded-xl border border-(--nc-border) bg-(--nc-bg-primary) px-4 py-3 text-(--nc-text-primary)";
const ensureSuccess = (response) => {
  if (response?.success === false) throw new Error(response.message || "The request failed.");
};

export default function ChangePasswordForm({ email, onCancel }) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const locked = useRef(false);
  const { register, handleSubmit, getValues, formState: { errors } } = useForm({
    defaultValues: { otp: "", newPassword: "", confirmPassword: "" },
  });

  useEffect(() => {
    if (!sent) return undefined;
    const timer = window.setInterval(() => setCooldown((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [sent]);

  const showError = (failure) => {
    const message = failure?.response?.data?.message || failure?.message || "Please try again.";
    setError(message);
    toast.error(message);
  };

  const sendCode = async () => {
    if (locked.current || cooldown > 0 || !email) return;
    locked.current = true;
    setBusy(true);
    setError("");
    try {
      ensureSuccess(await sendPasswordResetOtp({ email }));
      setSent(true);
      setCooldown(60);
      toast.success("Verification code sent. Check your email.");
    } catch (failure) {
      showError(failure);
    } finally {
      locked.current = false;
      setBusy(false);
    }
  };

  const savePassword = async ({ otp, newPassword }) => {
    if (locked.current || !sent || !email) return;
    locked.current = true;
    setBusy(true);
    setError("");
    try {
      ensureSuccess(await resetPassword({ email, otp, newPassword }));
    } catch (failure) {
      showError(failure);
      locked.current = false;
      setBusy(false);
      return;
    }
    // AuthContext clears the local session even if the logout request fails.
    try { await logout(); } catch { /* The local session is already cleared. */ }
    toast.success("Password changed. Sign in with your new password.");
    navigate(ROUTES.AUTH.LOGIN, { replace: true });
  };

  return (
    <div className="mt-5 rounded-xl border border-(--nc-border) p-4">
      <p className="text-sm text-(--nc-text-secondary)">
        Verify your account using a code sent to <strong>{email}</strong>.
        After changing your password, you will sign in again.
      </p>
      {!email && <p role="alert">Your account email is unavailable. Sign in again.</p>}
      {error && <p role="alert" className="mt-3 text-sm text-red-500">{error}</p>}
      {sent && (
        <form onSubmit={(event) => handleSubmit(savePassword)(event)} className="mt-4 space-y-4" noValidate>
          <fieldset disabled={busy} className="space-y-4 disabled:opacity-60">
            <label className="block text-sm font-semibold text-(--nc-text-primary)">
              Verification code
              <input {...register("otp", { required: "Enter the verification code.", pattern: { value: /^\d{6}$/, message: "Enter a 6-digit code." } })}
                inputMode="numeric" autoComplete="one-time-code" maxLength={6} className={fieldClass} aria-invalid={Boolean(errors.otp)} />
              {errors.otp && <span role="alert" className="text-red-500">{errors.otp.message}</span>}
            </label>
            <label className="block text-sm font-semibold text-(--nc-text-primary)">
              New password
              <input type="password" autoComplete="new-password" {...register("newPassword", { required: "Enter a new password.", minLength: { value: 8, message: "Use at least 8 characters." } })}
                className={fieldClass} aria-invalid={Boolean(errors.newPassword)} />
              {errors.newPassword && <span role="alert" className="text-red-500">{errors.newPassword.message}</span>}
            </label>
            <label className="block text-sm font-semibold text-(--nc-text-primary)">
              Confirm password
              <input type="password" autoComplete="new-password" {...register("confirmPassword", { required: "Confirm the password.", validate: (value) => value === getValues("newPassword") || "Passwords do not match." })}
                className={fieldClass} aria-invalid={Boolean(errors.confirmPassword)} />
              {errors.confirmPassword && <span role="alert" className="text-red-500">{errors.confirmPassword.message}</span>}
            </label>
            <button type="submit" className="rounded-xl bg-(--nc-primary) px-4 py-3 font-bold text-white">{busy ? "Please wait…" : "Save new password"}</button>
          </fieldset>
        </form>
      )}
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={sendCode} disabled={busy || cooldown > 0 || !email}
          className="rounded-xl border border-(--nc-border) px-4 py-3 text-sm font-bold text-(--nc-primary) disabled:opacity-50">
          {cooldown > 0 ? `Resend in ${cooldown}s` : sent ? "Resend code" : "Send verification code"}
        </button>
        <button type="button" onClick={onCancel} disabled={busy}
          className="rounded-xl border border-(--nc-border) px-4 py-3 text-sm text-(--nc-text-primary) disabled:opacity-50">Cancel</button>
      </div>
    </div>
  );
}
