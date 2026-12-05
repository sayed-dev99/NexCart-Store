import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { resetPassword } from "../../api/auth";
import { ROUTES } from "../../routes/routePaths";

import AuthLayout from "../../components/auth/AuthLayout";
import ResetPasswordForm from "../../components/auth/ResetPasswordForm";

const initialFormData = {
  otp: "",
  newPassword: "",
  confirmPassword: "",
};

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [formData, setFormData] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!email) {
      toast.error("Please request a password reset first.");

      navigate(ROUTES.AUTH.FORGOT_PASSWORD, {
        replace: true,
      });

      return;
    }

    if (!/^\d{6}$/.test(formData.otp)) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    if (formData.newPassword.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);

      await resetPassword({
        email,
        otp: formData.otp,
        newPassword: formData.newPassword,
      });

      toast.success("Password reset successfully!");

      navigate(ROUTES.AUTH.LOGIN, {
        replace: true,
      });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to reset password. Please try again.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <ResetPasswordForm
        email={email}
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
      />
    </AuthLayout>
  );
};

export default ResetPasswordPage;
