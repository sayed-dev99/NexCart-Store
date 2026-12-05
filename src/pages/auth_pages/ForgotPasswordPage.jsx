import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { sendPasswordResetOtp } from "../../api/auth";
import { ROUTES } from "../../routes/routePaths";

import AuthLayout from "../../components/auth/AuthLayout";
import ForgotPasswordForm from "../../components/auth/ForgotPasswordForm";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      toast.error("Please enter your email address.");
      return;
    }

    try {
      setIsSubmitting(true);
      setIsSent(false);

      const response = await sendPasswordResetOtp({
        email: trimmedEmail,
      });

      toast.success(
        response?.message || "Verification code sent successfully!",
      );

      setIsSent(true);

      navigate(ROUTES.AUTH.RESET_PASSWORD, {
        state: {
          email: trimmedEmail,
        },
      });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to send verification code. Please try again.";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <ForgotPasswordForm
        email={email}
        onChange={(event) => setEmail(event.target.value)}
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        isSent={isSent}
      />
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
