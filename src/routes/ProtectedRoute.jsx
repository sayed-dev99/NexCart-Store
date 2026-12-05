import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // Wait until the initial authentication check finishes.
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
  
  // Redirect unauthenticated customers to login.
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Allow authenticated customers to access the nested route.
  return <Outlet />;
};

export default ProtectedRoute;
