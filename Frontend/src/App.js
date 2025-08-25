import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './Components/Context/AuthContext';
import AppRoutes from './Routes/AppRoutes';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
