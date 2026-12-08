import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../../hooks/useAuth";
import { ROUTES } from "../../routes/routePaths";

import AuthLayout from "../../components/auth/AuthLayout";
import LoginForm from "../../components/auth/LoginForm";

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { login } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const onSubmit = async (data) => {
    const email = data.email.trim();

    try {
      await login({
        email,
        password: data.password,
      });

      toast.success("Welcome back!");

      const redirectTo = location.state?.from?.pathname || ROUTES.HOME;

      navigate(redirectTo, { replace: true });
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to log in. Please try again.";

      toast.error(message);
    }
  };

  return (
    <AuthLayout>
      <LoginForm
        control={control}
        errors={errors}
        onSubmit={handleSubmit(onSubmit)}
        isSubmitting={isSubmitting}
      />
    </AuthLayout>
  );
};

export default LoginPage;
