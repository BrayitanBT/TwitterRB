import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../Components/Context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/Iniciar" />;
  }
  return children;
};

export default ProtectedRoute;