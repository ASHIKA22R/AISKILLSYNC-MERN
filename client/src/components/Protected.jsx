import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Protected({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="center">Loading SkillSync…</div>;
  return user ? children : <Navigate to="/login" replace />;
}
