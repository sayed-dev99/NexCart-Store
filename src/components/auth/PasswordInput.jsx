import { useState } from "react";

const PasswordInput = ({
  id = "password",
  name = "password",
  label = "Password",
  value,
  onChange,
  placeholder = "Enter your password",
  autoComplete = "current-password",
  required = true,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="nc-form-group">
      <label htmlFor={id} className="nc-form-label">
        {label}
      </label>

      <div className="nc-input-wrapper">
        <i className="nc-input-icon fa-solid fa-lock" />

        <input
          id={id}
          name={name}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required={required}
          className="nc-form-input nc-password-input"
        />

        <button
          type="button"
          className="nc-password-toggle"
          onClick={() => setShowPassword((previous) => !previous)}
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          <i
            className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
          />
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
