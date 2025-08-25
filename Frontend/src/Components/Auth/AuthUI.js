import React from 'react';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';
import './Auth.css';

const AuthUI = ({ isLoginView, onToggleView, loginProps, signUpProps }) => {
  return (
    <div className="auth-container">
      <h1 className="auth-title">{isLoginView ? 'Iniciar Sesión' : 'Crear Cuenta'}</h1>
      
      {isLoginView 
        ? <LoginForm {...loginProps} /> 
        : <SignUpForm {...signUpProps} />
      }

      <div className="auth-toggle">
        {isLoginView ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'}
        <a href="#" className="auth-toggle-link" onClick={onToggleView}>
          {isLoginView ? ' Regístrate' : ' Inicia Sesión'}
        </a>
      </div>
    </div>
  );
};

export default AuthUI;