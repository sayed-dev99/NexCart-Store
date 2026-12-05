import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  sendRegistrationOtp,
  verifyRegistrationOtp,
} from "../../api/auth";
import { ROUTES } from "../../routes/routePaths";

import AuthLayout from "../../components/auth/AuthLayout";
import RegisterForm from "../../components/auth/RegisterForm";
import OtpVerificationForm from "../../components/auth/OtpVerificationForm";

const initialFormData = {
  username: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

const RegisterPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormData);
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("register");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // STEP 1: Request registration OTP
  const handleRegister = async (event) => {
    event.preventDefault();

    const username = formData.username.trim();
    const email = formData.email.trim();

    if (!username || !email || !formData.password) {
      toast.error("Please complete all required fields.");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);

      const payload = {
        username,
        email,
        password: formData.password,
        ...(formData.phone.trim() && {
          phone: formData.phone.trim(),
        }),
      };

      const response = await sendRegistrationOtp(payload);

      toast.success(
        response?.message || "Verification code sent successfully!",
      );

      setStep("verify");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to start registration. Please try again.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // STEP 2: Verify OTP and create account
  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      toast.error("Please enter a valid 6-digit code.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await verifyRegistrationOtp({
        email: formData.email.trim(),
        otp,
      });

      toast.success(
        response?.message || "Your account has been created successfully!",
      );

      navigate(ROUTES.AUTH.LOGIN, { replace: true });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Invalid verification code. Please try again.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    setOtp("");
    setStep("register");
  };

  return (
    <AuthLayout>
      {step === "register" ? (
        <RegisterForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleRegister}
          isSubmitting={isSubmitting}
        />
      ) : (
        <OtpVerificationForm
          email={formData.email.trim()}
          otp={otp}
          onChange={(event) => setOtp(event.target.value)}
          onSubmit={handleVerifyOtp}
          onBack={handleBack}
          isSubmitting={isSubmitting}
        />
      )}
    </AuthLayout>
  );
};

export default RegisterPage;
