import { Link } from "react-router-dom";

import { ROUTES } from "../../routes/routePaths";
import PasswordInput from "./PasswordInput";

const ResetPasswordForm = ({
  email,
  formData,
  onChange,
  onSubmit,
  isSubmitting,
}) => {
  return (
    <div className="nc-login-card nc-reset-card">
      <div className="nc-login-heading">
        <div className="nc-login-icon">
          <i className="fa-solid fa-lock" />
        </div>

        <span className="nc-login-eyebrow">CREATE NEW PASSWORD</span>

        <h1>Reset your password</h1>

        <p>
          Enter the verification code sent to your email and choose a new secure
          password.
        </p>

        <div className="nc-reset-email">
          <i className="fa-solid fa-envelope" />
          <span>{email}</span>
        </div>
      </div>

      <form onSubmit={onSubmit} className="nc-login-form">
        {/* OTP */}
        <div className="nc-form-group">
          <label htmlFor="otp" className="nc-form-label">
            Verification code
          </label>

          <input
            id="otp"
            name="otp"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            pattern="[0-9]{6}"
            placeholder="Enter 6-digit code"
            value={formData.otp}
            onChange={onChange}
            required
            className="nc-form-input nc-otp-input"
          />
        </div>

        {/* New Password */}
        <PasswordInput
          id="newPassword"
          name="newPassword"
          label="New password"
          value={formData.newPassword}
          onChange={onChange}
          placeholder="Enter your new password"
          autoComplete="new-password"
        />

        {/* Confirm Password */}
        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm new password"
          value={formData.confirmPassword}
          onChange={onChange}
          placeholder="Confirm your new password"
          autoComplete="new-password"
        />

        <div className="nc-register-password-hint">
          <i className="fa-solid fa-circle-info" />
          Your password must contain at least 8 characters.
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="nc-login-button"
        >
          {isSubmitting ? (
            <>
              <i className="fa-solid fa-spinner fa-spin" />
              Resetting password...
            </>
          ) : (
            <>
              Reset Password
              <i className="fa-solid fa-arrow-right" />
            </>
          )}
        </button>
      </form>

      <div className="nc-forgot-security">
        <div className="nc-feature-icon">
          <i className="fa-solid fa-shield-halved" />
        </div>

        <div>
          <strong>Keep your account secure</strong>
          <p>Never share your password or verification code.</p>
        </div>
      </div>

      <p className="nc-register-prompt">
        Remember your password?
        <Link to={ROUTES.AUTH.LOGIN}>
          Sign in
          <i className="fa-solid fa-arrow-right" />
        </Link>
      </p>
    </div>
  );
};

export default ResetPasswordForm;
