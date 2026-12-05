import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // Wait until the authentication check finishes.
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div
          className="h-10 w-10 animate-spin rounded-full border-4 border-current border-t-transparent"
          role="status"
          aria-label="Checking authentication"
        />
      </div>
    );
  }

  // Redirect authenticated customers away from guest-only pages.
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  // Allow unauthenticated customers to access public pages.
  return <Outlet />;
};

export default PublicRoute;
