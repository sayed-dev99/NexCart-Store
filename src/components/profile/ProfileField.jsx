const ProfileField = ({ label, name, value, onChange, placeholder, type = "text", disabled = false, multiline = false, required = false }) => {
  const classes = "w-full rounded-xl border border-[var(--nc-border)] bg-[var(--nc-bg-primary)] px-4 py-3 text-sm text-[var(--nc-text-primary)] placeholder:text-[var(--nc-text-muted)] outline-none transition focus:border-[var(--nc-primary)] focus:ring-2 focus:ring-[var(--nc-primary-soft)] disabled:cursor-not-allowed disabled:opacity-65";
  return (
    <div className="space-y-2">
      <label htmlFor={name} className="block text-xs font-bold tracking-wide text-[var(--nc-text-secondary)]">{label}{required && <span className="ml-1 text-rose-400">*</span>}</label>
      {multiline
        ? <textarea id={name} name={name} value={value ?? ""} onChange={onChange} placeholder={placeholder} disabled={disabled} rows={4} className={`${classes} resize-y`} />
        : <input id={name} name={name} type={type} value={value ?? ""} onChange={onChange} placeholder={placeholder} disabled={disabled} required={required} className={classes} />}
    </div>
  );
};
export default ProfileField;
