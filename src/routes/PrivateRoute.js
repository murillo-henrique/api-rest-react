import React from 'react';
import { Navigate } from 'react-router';

export default function PrivateRoute({ children, redirectTo = '/login' }) {
  const isAuthenticated = false;

  return isAuthenticated ? children : <Navigate to={redirectTo} />;
}
