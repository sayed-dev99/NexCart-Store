const OtpVerificationForm = ({
  email,
  otp,
  onChange,
  onSubmit,
  onBack,
  isSubmitting,
}) => {
  return (
    <div className="nc-login-card nc-register-card">
      <div className="nc-login-heading">
        <div className="nc-login-icon">
          <i className="fa-solid fa-envelope-circle-check" />
        </div>

        <span className="nc-login-eyebrow">EMAIL VERIFICATION</span>

        <h1>Verify your email</h1>

        <p>We've sent a verification code to:</p>

        <strong className="nc-otp-email">{email}</strong>
      </div>

      <form onSubmit={onSubmit} className="nc-login-form">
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
            value={otp}
            onChange={onChange}
            required
            className="nc-form-input nc-otp-input"
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting || otp.length !== 6}
          className="nc-login-button"
        >
          {isSubmitting ? (
            <>
              <i className="fa-solid fa-spinner fa-spin" />
              Verifying...
            </>
          ) : (
            <>
              Verify & Create Account
              <i className="fa-solid fa-arrow-right" />
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="nc-otp-back"
        >
          <i className="fa-solid fa-arrow-left" />
          Back to registration
        </button>
      </form>

      <div className="nc-login-security">
        <i className="fa-solid fa-shield-halved" />
        Your verification code is private. Never share it.
      </div>
    </div>
  );
};

export default OtpVerificationForm;
