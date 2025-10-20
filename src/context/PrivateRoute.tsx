import { useKeycloak } from '@react-keycloak/web';
import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

interface PrivateRouteProps {
  children: ReactNode;
  requiredRole?: string;
}

function PrivateRoute({ children, requiredRole = undefined }: PrivateRouteProps) {
  const { keycloak } = useKeycloak();

  const isLoggedIn = keycloak.authenticated;

  if (!isLoggedIn) {
    return <Navigate to="/" />;
  }

  if (requiredRole) {
    const roles = keycloak.tokenParsed?.realm_access?.roles || [];
    if (!roles.includes(requiredRole)) {
      return <Navigate to="/" />;
    }
  }

  return <>{children}</>;
}

export default PrivateRoute;
