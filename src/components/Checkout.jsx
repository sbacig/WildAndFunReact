import React, { useState } from 'react';
import './Login.css'; // Reutilizamos los estilos del Login

const Checkout = ({ carrito, user, procesarCompra, cerrarModal }) => {
  const [telefono, setTelefono] = useState('');
  const total = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Armamos la orden de compra
    const orden = {
      buyer: {
        name: user.name,
        email: user.email,
        phone: telefono
      },
      items: carrito,
      total: total,
      date: new Date().toLocaleString()
    };

    procesarCompra(orden);
  };

  return (
    <div className="auth-container">
      <h2>Confirmar Reserva 🏔️</h2>
      <div className="resumen-checkout">
        <p><strong>Usuario:</strong> {user.name} ({user.email})</p>
        <p><strong>Total a pagar:</strong> ${total}</p>
      </div>

      <form onSubmit={handleSubmit} className="auth-form">
        <label>Teléfono de contacto:</label>
        <input 
          type="tel" 
          placeholder="Ej: +54 9 11..." 
          value={telefono} 
          onChange={(e) => setTelefono(e.target.value)} 
          required 
        />
        
        <button type="submit" className="btn-confirmar">¡Comprar Ahora!</button>
        <button type="button" onClick={cerrarModal} className="btn-cancel">Cancelar</button>
      </form>
    </div>
  );
};

export default Checkout;