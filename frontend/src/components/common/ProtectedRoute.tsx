import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { AuthUser } from '../../types/auth';

interface ProtectedRouteProps {
  allowedRoles?: AuthUser['role'][];
  children?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles, children }) => {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If authenticated but unauthorized, redirect to their role's home view
    if (user.role === 'SUPER_ADMIN') {
      return <Navigate to="/super-admin" replace />;
    }
    if (user.role === 'CASHIER') {
      return <Navigate to="/cashier" replace />;
    }
    if (user.role === 'WAITER') {
      return <Navigate to="/waiter" replace />;
    }
    if (user.role === 'KITCHEN') {
      return <Navigate to="/kitchen" replace />;
    }
    return <Navigate to="/admin/dashboard" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};
