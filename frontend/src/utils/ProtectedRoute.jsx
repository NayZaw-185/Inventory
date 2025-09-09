import { useAuth } from "../context/AuthContext.jsx";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom"; // should be react-router-dom, not react-router

const ProtectedRoutes = ({ children, requirRole }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else if (requirRole && !requirRole.includes(user.role)) {
      navigate("/unauthorized");
    }
  }, [user, navigate, requirRole]);

  if (!user) return null;
  if (requirRole && !requirRole.includes(user.role)) return null;

  return children;
};

export default ProtectedRoutes;
