import React, { useState } from 'react';
import { useAuth } from '../Context/AuthContext';
import AuthUI from './AuthUI';

const AuthContainer = () => {
  // Lógica y Conexión con el Contexto
  const { login, signup } = useAuth();
  
  // Estado para la vista
  const [isLoginView, setIsLoginView] = useState(true);

  // Estado centralizado para TODOS los campos del formulario
  const [name, setName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Función para limpiar los campos
  const clearFields = () => {
    setName('');
    setHandle('');
    setEmail('');
    setPassword('');
  };

  // Manejadores de eventos
  const handleToggleView = (e) => {
    e.preventDefault();
    setIsLoginView(!isLoginView);
    clearFields(); // Limpia los campos al cambiar de vista
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    const success = signup(name, handle, email, password);
    if (success) {
      setIsLoginView(true); // Cambiar a la vista de login
      clearFields();
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    // App.js se encarga de redirigir
  };

  // Empaquetamos las props para pasarlas a los componentes de presentación
  const loginProps = {
    email,
    password,
    onEmailChange: (e) => setEmail(e.target.value),
    onPasswordChange: (e) => setPassword(e.target.value),
    onSubmit: handleLogin,
  };

  const signUpProps = {
    name,
    handle,
    email,
    password,
    onNameChange: (e) => setName(e.target.value),
    onHandleChange: (e) => setHandle(e.target.value),
    onEmailChange: (e) => setEmail(e.target.value),
    onPasswordChange: (e) => setPassword(e.target.value),
    onSubmit: handleSignUp,
  };

  // El contenedor renderiza la UI y le pasa toda la información y funciones
  return (
    <AuthUI 
      isLoginView={isLoginView}
      onToggleView={handleToggleView}
      loginProps={loginProps}
      signUpProps={signUpProps}
    />
  );
};

export default AuthContainer;