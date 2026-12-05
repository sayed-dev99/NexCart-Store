const AuthInput = ({
  id,
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon,
  autoComplete,
  required = true,
}) => {
  return (
    <div className="nc-form-group">
      <label htmlFor={id} className="nc-form-label">
        {label}
      </label>

      <div className="nc-input-wrapper">
        {icon && <i className={`nc-input-icon ${icon}`} />}

        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required={required}
          className="nc-form-input"
        />
      </div>
    </div>
  );
};

export default AuthInput;
