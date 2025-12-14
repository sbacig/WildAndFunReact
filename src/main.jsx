import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { HelmetProvider } from 'react-helmet-async';
import 'react-toastify/dist/ReactToastify.css'; // Estilos para las notificaciones

// Aquí envolvemos la app con todos los proveedores necesarios (Auth, Cart, Helmet).
// Esto hace que la "magia" del estado global funcione en todos lados.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </HelmetProvider>
  </React.StrictMode>,
);