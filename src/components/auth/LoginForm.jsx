import { Link } from "react-router-dom";

import { ROUTES } from "../../routes/routePaths";
import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";

const LoginForm = ({ formData, onChange, onSubmit, isSubmitting }) => {
  return (
    <div className="nc-login-card">
      <div className="nc-login-heading">
        <div className="nc-login-icon">
          <i className="fa-solid fa-user-lock" />
        </div>

        <span className="nc-login-eyebrow">WELCOME BACK</span>

        <h1>Sign in to your account</h1>

        <p>Enter your credentials to continue your shopping journey.</p>
      </div>

      <form onSubmit={onSubmit} className="nc-login-form">
        <AuthInput
          id="email"
          name="email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          icon="fa-solid fa-envelope"
          autoComplete="email"
          value={formData.email}
          onChange={onChange}
        />

        <div className="nc-password-group">
          <PasswordInput value={formData.password} onChange={onChange} />

          <Link to={ROUTES.AUTH.FORGOT_PASSWORD} className="nc-forgot-link">
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="nc-login-button"
        >
          {isSubmitting ? (
            <>
              <i className="fa-solid fa-spinner fa-spin" />
              Signing in...
            </>
          ) : (
            <>
              Sign In
              <i className="fa-solid fa-arrow-right" />
            </>
          )}
        </button>
      </form>

      <div className="nc-login-divider">
        <span>YOUR SHOPPING JOURNEY STARTS HERE</span>
      </div>

      <div className="nc-login-security">
        <i className="fa-solid fa-shield-halved" />
        <span>Your information is protected and secure.</span>
      </div>

      <p className="nc-register-prompt">
        Don't have an account?
        <Link to={ROUTES.AUTH.REGISTER}>
          Create an account
          <i className="fa-solid fa-arrow-right" />
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;
