import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // if not logged in
  if (!token) {
    return <Navigate to="/login" />;
  }

  // if user not admin
  if (user?.role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  // allow admin page
  return children;
}

export default AdminRoute;