import { Navigate } from "react-router-dom";
import { useRole } from "@/contexts/RoleContext";
import { UserRole } from "@/types";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole: UserRole;
}

const ProtectedRoute = ({ children, allowedRole }: ProtectedRouteProps) => {
  const { currentRole, isAuthenticated } = useRole();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (currentRole !== allowedRole) {
    // Role မကိုက်ညီရင် မိမိ Dashboard ကို ပြန်ပို့မည်
    return <Navigate to={`/${currentRole}`} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;