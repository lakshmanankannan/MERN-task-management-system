import { Navigate } from "react-router-dom";

function PrivateRoute({ children }) {

  const token = localStorage.getItem("token");

  // if no token → go to login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // if token exists → allow page
  return children;
}

export default PrivateRoute;