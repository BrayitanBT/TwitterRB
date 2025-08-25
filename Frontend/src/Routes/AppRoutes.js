import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import TwitterFeedContainer from '../Components/Feed/TwitterFeedContainer';
import AuthContainer from '../Components/Auth/AuthContainer';
import { useAuth } from '../Components/Context/AuthContext';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route 
        path="/" element={<ProtectedRoute>
                            <TwitterFeedContainer />
                            </ProtectedRoute>} 
      />
      <Route 
        path="/Iniciar" element={isAuthenticated ? <Navigate to="/" /> : <AuthContainer />} 
      />
      <Route 
        path="*" element={<Navigate to="/" />} 
      />
    </Routes>
  );
};

export default AppRoutes;