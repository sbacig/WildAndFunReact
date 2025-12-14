import React from 'react';
import './Carrito.css';

const Carrito = ({ carrito, agregarAlCarrito, disminuirCantidad, eliminarProducto, iniciarCheckout }) => {
  
  // Calcular total global
  const totalGlobal = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);

  if (carrito.length === 0) {
    return <p className="carrito-vacio">El carrito está vacío 😢. ¡Agrega aventuras!</p>;
  }

  return (
    <>
      <div className="carrito-items">
        {carrito.map((item) => (
          <div key={item.name} className="carrito-item">
            <img src={item.image} alt={item.name} />
            
            <div className="carrito-detalles">
              <h4>{item.name}</h4>
              
              <div className="controles-cantidad">
                <button className="btn-cantidad" onClick={() => disminuirCantidad(item.name)}>-</button>
                <span className="cantidad-numero">{item.cantidad}</span>
                <button className="btn-cantidad" onClick={() => agregarAlCarrito(item)}>+</button>
              </div>

              <p className="subtotal">
                Subtotal: <strong>${item.price * item.cantidad}</strong>
              </p>
            </div>

            <button 
              onClick={() => eliminarProducto(item.name)} 
              className="btn-eliminar"
              title="Eliminar del carrito"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="carrito-footer">
        <h3>Total Final: ${totalGlobal}</h3>
        <button className="btn-pagar" onClick={iniciarCheckout}>
          Continuar Compra
        </button>
      </div>
    </>
  );
};

export default Carrito;