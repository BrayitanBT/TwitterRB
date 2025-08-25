import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true); // ¡Nuevo! Para saber si estamos verificando la sesión

  // ¡NUEVO! Verificar si hay una sesión guardada al cargar la app
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('authUser');

    if (token && user) {
      setCurrentUser(JSON.parse(user));
      setIsAuthenticated(true);
    }
    setLoading(false); // Terminamos de verificar
  }, []);

  // --- LÓGICA ASÍNCRONA CON LA API ---

  const signup = async (name, handle, email, password) => {
    try {
      const response = await fetch('http://localhost:3001/usuarios', { // Llama a tu endpoint de registro
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({name, handle, email, password}),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al registrar la cuenta.');
      }

      alert('¡Cuenta creada exitosamente! Por favor, inicia sesión.');
      return true;

    } catch (error) {
      alert(error.message);
      return false;
    }
  };

  const login = async (email, password) => {
    try {
      const response = await fetch('http://localhost:3001/login', { // Llama a tu endpoint de login
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Correo o contraseña incorrectos.');
      }

      const { token, user } = await response.json(); // Tu API debe devolver el token y los datos del usuario

      // ¡NUEVO! Guardar el token y el usuario en localStorage para persistir la sesión
      localStorage.setItem('authToken', token);
      localStorage.setItem('authUser', JSON.stringify(user));
      
      setCurrentUser(user);
      setIsAuthenticated(true);
      return true;

    } catch (error) {
      alert(error.message);
      return false;
    }
  };

  const logout = () => {
    // ¡NUEVO! Limpiar localStorage al cerrar sesión
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    
    setCurrentUser(null);
    setIsAuthenticated(false);
  };

  // El valor del proveedor ahora incluye el estado de carga
  const value = {
    currentUser,
    isAuthenticated,
    loading, // Pasamos el estado de carga
    login,
    signup,
    logout,
  };

  // No renderizamos nada hasta que terminemos de verificar la sesión inicial
  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};