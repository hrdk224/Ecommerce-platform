import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

export const ProtectedAdminRoute = ({ children }) => {
  const { admin } = useAdmin();

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};
