import React, { useState } from 'react';
import './Login.css'; 

function Login() {
  // Estados para el formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [recoveryEmail, setRecoveryEmail] = useState(''); 

  // Estados para el flujo de pantallas
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isRecovering, setIsRecovering] = useState(false); 

  // Función para manejar el envío del formulario de Login
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Validación de campos vacíos
    if (email.trim() === '' || password.trim() === '') {
      alert('❌ Por favor, rellena todos los campos');
      return;
    }

    // 2. Validación: Estructura correcta de un Correo Electrónico (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('❌ El correo electrónico no tiene un formato válido.');
      return;
    }

    // 3. Validación: Contraseña con mínimo 8 caracteres
    if (password.length < 8) {
      alert('❌ La contraseña es demasiado corta. Debe tener un mínimo de 8 caracteres.');
      return;
    }

    // --- LOGICA DE VERIFICACIÓN DE CREDENCIALES CORREGIDA 🛠️ ---
    const savedPassword = localStorage.getItem(`password_${email}`);

    if (savedPassword !== null) {
      // Si el correo ya existe en la base de datos, VERIFICAMOS la contraseña
      if (password !== savedPassword) {
        alert('❌ Contraseña incorrecta. Inténtalo de nuevo o recupera tu contraseña.');
        return; // Frena el inicio de sesión aquí
      }
    } else {
      // Si el correo NO existe, lo registramos automáticamente con la contraseña que puso
      localStorage.setItem(`password_${email}`, password);
      alert('📝 Cuenta registrada exitosamente con estas credenciales.');
    }

    // Si pasa la verificación o es nuevo, inicia sesión
    setIsLoggedIn(true);

    // Verificamos si este correo ya cuenta con suscripción activa
    const checkSubscription = localStorage.getItem(`subscribed_${email}`);
    if (checkSubscription === 'true') {
      setIsSubscribed(true); 
    } else {
      setIsSubscribed(false); 
    }
  };

  // Función para manejar la acción de Suscribirse
  const handleSubscribe = () => {
    localStorage.setItem(`subscribed_${email}`, 'true');
    setIsSubscribed(true);
    alert('¡Gracias por suscribirte a la plataforma! 🎉');
  };

  // Función para recuperar contraseña con candado de correo
  const handleRecoverySubmit = (e) => {
    e.preventDefault();
    
    if (recoveryEmail.trim() === '') {
      alert('Por favor, ingresa tu correo electrónico');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(recoveryEmail)) {
      alert('❌ Por favor, introduce una estructura de correo válida para buscar tu cuenta.');
      return;
    }
    
    const savedPassword = localStorage.getItem(`password_${recoveryEmail}`);

    if (savedPassword) {
      alert(`🔑 Cuenta encontrada.\nSe ha enviado un enlace de recuperación a tu bandeja de entrada.\n\n(Simulación de respaldo: Tu contraseña actual es: "${savedPassword}")`);
      setRecoveryEmail('');
      setIsRecovering(false);
    } else {
      alert(`❌ El correo electrónico "${recoveryEmail}" no se encuentra registrado en nuestra plataforma.`);
    }
  };

  // Función para "Cerrar Sesión" y volver al inicio
  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsSubscribed(false);
    setEmail('');
    setPassword('');
  };

  
  

  if (isRecovering) {
    return (
      <div className="login-container">
        <form className="login-form" onSubmit={handleRecoverySubmit}>
          <h2>Recuperar Contraseña</h2>
          <p className="welcome-text">Ingresa tu correo electrónico registrado para recuperar tus credenciales de acceso.</p>
          
          <div className="input-group">
            <label htmlFor="recoveryEmail">Correo Electrónico</label>
            <input 
              type="email" 
              id="recoveryEmail" 
              value={recoveryEmail}
              onChange={(e) => setRecoveryEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
              required 
            />
          </div>

          <button type="submit" className="login-btn">Recuperar Contraseña</button>
          
          <p onClick={() => { setIsRecovering(false); setRecoveryEmail(''); }} className="forgot-password">Regresar al Iniciar Sesión</p>
        </form>
      </div>
    );
  }

  if (isLoggedIn && isSubscribed) {
    return (
      <div className="login-container">
        <div className="login-form success-screen">
          <h2>¡Bienvenido de nuevo! ✨</h2>
          <p className="welcome-text">Tu cuenta (<strong>{email}</strong>) se encuentra activa.</p>
          <div className="service-box">
            <p>🚀 Ya puedes disfrutar de todos nuestros servicios premium.</p>
          </div>
          <button onClick={handleLogout} className="login-btn logout-btn">Cerrar Sesión</button>
        </div>
      </div>
    );
  }

  if (isLoggedIn && !isSubscribed) {
    return (
      <div className="login-container">
        <div className="login-form subscribe-screen">
          <h2>¡Paso Casi Listo! 🎟️</h2>
          <p>Para acceder al contenido exclusivo de la plataforma, necesitas activar tu suscripción.</p>
          
          <div className="offer-box">
            <h3>Plan Maxi Premium</h3>
            <p>Acceso ilimitado • Soporte 24/7</p>
          </div>

          <button onClick={handleSubscribe} className="login-btn subscribe-btn">
            Pulsar para Suscribirse ⚡
          </button>
          
          <p onClick={handleLogout} className="forgot-password">Regresar al Login</p>
        </div>
      </div>
    );
  }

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
            placeholder="Tu contraseña (mín. 8 caracteres)"
            required 
          />
        </div>

        <button type="submit" className="login-btn">Ingresar</button>
        
        <p onClick={() => setIsRecovering(true)} className="forgot-password">¿Olvidaste tu contraseña? :(</p>
      </form>
    </div>
  );
}

export default Login;