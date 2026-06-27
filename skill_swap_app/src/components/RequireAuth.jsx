import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/useAuth';

export default function RequireAuth({ children }) {
  const auth = useAuth();
  const location = useLocation();
  const isAuthenticated = Boolean(auth?.isAuthenticated);
  const isReady = auth?.ready !== false;

  if (!isReady) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return children;
}



