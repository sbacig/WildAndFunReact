import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin, cerrarModal }) => {
  // Estado para saber si estamos en modo "Login" o "Registro"
  const [esRegistro, setEsRegistro] = useState(false);

  // Campos del formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState(''); // Solo para registro
  const [error, setError] = useState('');

  // ⚠️ URL DE MOCKAPI (La que termina en /users)
  
  const URL_USERS = 'https://693ccdecb762a4f15c417f95.mockapi.io/users'; 

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (URL_USERS.includes('TU-URL-REAL')) {
      setError('⚠️ Error: No has configurado la URL en Login.jsx');
      return;
    }

    try {
      if (esRegistro) {
        // --- LÓGICA DE REGISTRO (CREAR USUARIO) ---
        
        // 1. Validar que no exista el email (Opcional pero recomendado)
        const checkResp = await fetch(URL_USERS);
        const usuarios = await checkResp.json();
        const existe = usuarios.find(u => u.email === email);
        
        if (existe) {
          setError('Este email ya está registrado. Intenta iniciar sesión.');
          return;
        }

        // 2. Crear el usuario (POST)
        const nuevoUsuario = {
          name: nombre,
          email: email,
          password: password,
          orders: [] // Inicializamos el historial vacío
        };

        const response = await fetch(URL_USERS, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(nuevoUsuario)
        });

        if (response.ok) {
          const userCreated = await response.json();
          onLogin(userCreated); // Logueamos automáticamente al crear
        } else {
          setError('Error al crear usuario.');
        }

      } else {
        // --- LÓGICA DE LOGIN (VALIDAR USUARIO) ---
        
        const response = await fetch(URL_USERS);
        if (!response.ok) throw new Error('Error al conectar con API');
        
        const users = await response.json();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          onLogin(user);
        } else {
          setError('Usuario o contraseña incorrectos.');
        }
      }
    } catch (err) {
      console.error(err);
      setError('Error de conexión. Revisa tu internet o la URL de la API.');
    }
  };

  return (
    <div className="auth-container">
      <h2>{esRegistro ? 'Crear Cuenta 📝' : 'Iniciar Sesión 🔐'}</h2>
      <p>
        {esRegistro 
          ? 'Únete a la aventura.' 
          : 'Necesitas identificarte para confirmar tu reserva.'}
      </p>
      
      <form onSubmit={handleSubmit} className="auth-form">
        {/* Campo Nombre (Solo visible en Registro) */}
        {esRegistro && (
          <input 
            type="text" 
            placeholder="Tu Nombre Completo" 
            value={nombre} 
            onChange={(e) => setNombre(e.target.value)} 
            required 
          />
        )}

        <input 
          type="email" 
          placeholder="Tu Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        
        {error && <p className="error-msg">{error}</p>}
        
        <button type="submit" className="btn-login">
          {esRegistro ? 'Registrarme' : 'Ingresar'}
        </button>

        {/* Botón para cambiar entre Login y Registro */}
        <p className="toggle-auth" onClick={() => {
            setEsRegistro(!esRegistro);
            setError('');
          }}>
          {esRegistro 
            ? '¿Ya tienes cuenta? Inicia sesión aquí' 
            : '¿No tienes cuenta? Regístrate gratis'}
        </p>

        <button type="button" onClick={cerrarModal} className="btn-cancel">Cancelar</button>
      </form>
    </div>
  );
};

export default Login;