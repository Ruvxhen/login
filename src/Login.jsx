import React, { useState } from 'react';
import './Login.css'; // Importamos los estilos que crearemos en el siguiente paso

function Login() {
  // Estados para almacenar el usuario y la contraseña
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Función para manejar el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    //  cconectar esto con tu base de datos o API
    if (email === '' || password === '') {
      alert('Por favor, rellena todos los campos');
    } else {
      console.log('Datos de inicio de sesión:', { email, password });
      alert('¡Inicio de sesión simula exitoso!');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Iniciar Sesión</h2>
        
        <div className="input-group">
          <label htmlFor="email">Correo Electrónico</label>
          <input 
            type="email" 
            id="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ejemplo@correo.com"
            required 
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Contraseña</label>
          <input 
            type="password" 
            id="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Tu contraseña"
            required 
          />
        </div>

        <button type="submit" className="login-btn">Ingresar</button>
        
        <p className="forgot-password">¿Olvidaste tu contraseña? :(</p>
      </form>
    </div>
  );
}

export default Login;