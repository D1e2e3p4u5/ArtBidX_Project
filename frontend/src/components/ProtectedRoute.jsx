import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  // Check if a logged-in user exists in local session storage
  const isAuthenticated = localStorage.getItem("currentUser");

  if (!isAuthenticated) {
    // Redirect to login if they try to sneak in without an account
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;