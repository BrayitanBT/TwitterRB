import React from 'react';

const SignUpForm = ({ name, handle, email, password, onNameChange, onHandleChange, onEmailChange, onPasswordChange, onSubmit }) => {
  return (
    <form className="auth-form" onSubmit={onSubmit}>
      <input type="text" placeholder="Nombre" className="auth-input" value={name} onChange={onNameChange} required />
      <input type="text" placeholder="Usuario (sin @)" className="auth-input" value={handle} onChange={onHandleChange} required />
      <input type="email" placeholder="Correo electrónico" className="auth-input" value={email} onChange={onEmailChange} required />
      <input type="password" placeholder="Contraseña" className="auth-input" value={password} onChange={onPasswordChange} required />
      <button type="submit" className="auth-button">Crear Cuenta</button>
    </form>
  );
};

export default SignUpForm;