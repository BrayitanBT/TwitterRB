import React from 'react';

const LoginForm = ({ email, password, onEmailChange, onPasswordChange, onSubmit }) => {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <input 
        type="email" 
        placeholder="Correo electrónico" 
        className="auth-input" 
        value={email}
        onChange={onEmailChange}
        required 
      />
      <input 
        type="password" 
        placeholder="Contraseña" 
        className="auth-input" 
        value={password}
        onChange={onPasswordChange}
        required 
      />
      <button type="submit" className="auth-button">Iniciar Sesión</button>
    </form>
  );
};

export default LoginForm;
