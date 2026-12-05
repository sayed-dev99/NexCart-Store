import { Link } from "react-router-dom";

import { ROUTES } from "../../routes/routePaths";
import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";

const RegisterForm = ({ formData, onChange, onSubmit, isSubmitting }) => {
  return (
    <div className="nc-login-card nc-register-card">
      <div className="nc-login-heading">
        <div className="nc-login-icon">
          <i className="fa-solid fa-user-plus" />
        </div>

        <span className="nc-login-eyebrow">JOIN NEXCART</span>

        <h1>Create your account</h1>

        <p>Join us and discover a smarter way to shop.</p>
      </div>

      <form onSubmit={onSubmit} className="nc-login-form">
        <AuthInput
          id="username"
          name="username"
          label="Full name"
          placeholder="Enter your full name"
          icon="fa-solid fa-user"
          autoComplete="name"
          value={formData.username}
          onChange={onChange}
        />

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

        <AuthInput
          id="phone"
          name="phone"
          label="Phone number"
          type="tel"
          placeholder="Enter your phone number (optional)"
          icon="fa-solid fa-phone"
          autoComplete="tel"
          value={formData.phone}
          onChange={onChange}
          required={false}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={onChange}
          placeholder="Create a strong password"
          autoComplete="new-password"
        />

        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          value={formData.confirmPassword}
          onChange={onChange}
          placeholder="Enter your password again"
          autoComplete="new-password"
        />

        <div className="nc-register-password-hint">
          <i className="fa-solid fa-circle-info" />
          Use at least 8 characters for your password.
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="nc-login-button"
        >
          {isSubmitting ? (
            <>
              <i className="fa-solid fa-spinner fa-spin" />
              Sending verification code...
            </>
          ) : (
            <>
              Create Account
              <i className="fa-solid fa-arrow-right" />
            </>
          )}
        </button>
      </form>

      <div className="nc-login-security">
        <i className="fa-solid fa-shield-halved" />
        Your information is protected and secure.
      </div>

      <p className="nc-register-prompt">
        Already have an account?
        <Link to={ROUTES.AUTH.LOGIN}>
          Sign in
          <i className="fa-solid fa-arrow-right" />
        </Link>
      </p>
    </div>
  );
};

export default RegisterForm;
