import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export const AdminRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuth, isAdmin, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  if (!isAuth) return <Navigate to="/" />;
  if (!isAdmin) return <Navigate to="/" />;

  return children;
};

