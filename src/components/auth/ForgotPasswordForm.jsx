import { Link } from "react-router-dom";

import { ROUTES } from "../../routes/routePaths";
import AuthInput from "./AuthInput";

const ForgotPasswordForm = ({
  email,
  onChange,
  onSubmit,
  isSubmitting,
  isSent,
}) => {
  return (
    <div className="nc-login-card nc-forgot-card">
      <div className="nc-login-heading">
        <div className="nc-login-icon">
          <i className="fa-solid fa-key" />
        </div>

        <span className="nc-login-eyebrow">ACCOUNT RECOVERY</span>

        <h1>Forgot your password?</h1>

        <p>
          Don't worry! It happens. Enter your email address and we'll send you a
          verification code to reset your password.
        </p>
      </div>

      {isSent && (
        <div className="nc-reset-success">
          <i className="fa-solid fa-circle-check" />

          <div>
            <strong>Verification code requested!</strong>
            <p>Check your inbox and use the code to reset your password.</p>
          </div>
        </div>
      )}

      <form onSubmit={onSubmit} className="nc-login-form">
        <AuthInput
          id="email"
          name="email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          icon="fa-solid fa-envelope"
          autoComplete="email"
          value={email}
          onChange={onChange}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="nc-login-button"
        >
          {isSubmitting ? (
            <>
              <i className="fa-solid fa-spinner fa-spin" />
              Sending code...
            </>
          ) : (
            <>
              Send Verification Code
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
          <strong>Secure account recovery</strong>
          <p>We'll help you regain access to your account securely.</p>
        </div>
      </div>

      <p className="nc-register-prompt">
        Remember your password?
        <Link to={ROUTES.AUTH.LOGIN}>
          Back to Login
          <i className="fa-solid fa-arrow-right" />
        </Link>
      </p>
    </div>
  );
};

export default ForgotPasswordForm;
