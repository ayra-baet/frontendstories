import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../contexts/use-auth";

function ProtectedRoute() {
  const { user, isLoading, error } = useAuth();

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (user === null) return <Navigate to="/login" replace />;

  return <Outlet />;
}

export default ProtectedRoute;
