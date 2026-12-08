import { Link } from "react-router-dom";
import { Controller } from "react-hook-form";

import { ROUTES } from "../../routes/routePaths";
import AuthInput from "./AuthInput";
import PasswordInput from "./PasswordInput";

const LoginForm = ({ control, errors, onSubmit, isSubmitting }) => {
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

      <form onSubmit={onSubmit} className="nc-login-form" noValidate>
        <Controller
          name="email"
          control={control}
          rules={{
            required: "Email address is required.",
            validate: (value) =>
              /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
              "Please enter a valid email address.",
          }}
          render={({ field }) => (
            <AuthInput
              id="email"
              name={field.name}
              label="Email address"
              type="email"
              placeholder="you@example.com"
              icon="fa-solid fa-envelope"
              autoComplete="email"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />

        {errors.email && (
          <p role="alert" className="text-sm text-red-500">
            {errors.email.message}
          </p>
        )}

        <div className="nc-password-group">
          <Controller
            name="password"
            control={control}
            rules={{
              required: "Password is required.",
            }}
            render={({ field }) => (
              <PasswordInput
                name={field.name}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          {errors.password && (
            <p role="alert" className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}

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
