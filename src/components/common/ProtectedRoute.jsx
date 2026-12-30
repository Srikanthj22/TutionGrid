import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { siteConfig } from '../../config/siteConfig';

export function ProtectedRoute({ allowedRoles = [], children }) {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (siteConfig.allowDashboardPreview) {
    return children;
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F7FC] text-[#475569]">
        <p className="text-sm font-medium">Checking session…</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    const returnTo = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?returnTo=${returnTo}`} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    const fallback = user?.role === 'ADMIN' ? '/admin' : '/tuitions';
    return <Navigate to={fallback} replace />;
  }

  return children;
}
