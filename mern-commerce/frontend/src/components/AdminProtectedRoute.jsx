import { Navigate } from "react-router-dom";

function AdminProtectedRoute({
  children,
}) {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  if (!user) {
    return <Navigate to="/" />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/products" />;
  }

  return children;
}

export default AdminProtectedRoute;