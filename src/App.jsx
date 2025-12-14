import React, { useState } from 'react';
import './App.css';
import GaleriaServicios from './components/GaleriaServicios';
import Carrito from './components/Carrito';
import Login from './components/Login';
import Checkout from './components/Checkout';

function App() {
  // --- ESTADOS ---
  const [carrito, setCarrito] = useState([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [user, setUser] = useState(null); // null = nadie logueado
  const [pasoCheckout, setPasoCheckout] = useState('carrito'); // 'carrito' | 'login' | 'checkout'

  // --- LÓGICA DEL CARRITO ---
  const agregarAlCarrito = (servicio) => {
    // Buscamos si ya existe por nombre
    const existe = carrito.find(item => item.name === servicio.name);
    
    if (existe) {
      // Si existe, sumamos 1
      const carritoActualizado = carrito.map(item => 
        item.name === servicio.name ? { ...item, cantidad: item.cantidad + 1 } : item
      );
      setCarrito(carritoActualizado);
    } else {
      // Si no, lo agregamos con cantidad 1
      setCarrito([...carrito, { ...servicio, cantidad: 1 }]);
    }
    setMostrarCarrito(true); // Abrimos el modal
  };

  const disminuirCantidad = (nombre) => {
    const carritoActualizado = carrito.map(item => {
      if (item.name === nombre) return { ...item, cantidad: item.cantidad - 1 };
      return item;
    }).filter(item => item.cantidad > 0); // Si llega a 0, se borra
    setCarrito(carritoActualizado);
  };

  const eliminarProducto = (nombre) => {
    setCarrito(carrito.filter(item => item.name !== nombre));
  };

  // --- LÓGICA DE USUARIOS Y NAVEGACIÓN ---
  const iniciarCheckout = () => {
    if (user) {
      setPasoCheckout('checkout'); // Si ya está logueado, a pagar
    } else {
      setPasoCheckout('login');    // Si no, a loguearse
    }
  };

  const handleLogin = (usuarioLogueado) => {
    setUser(usuarioLogueado);
    setPasoCheckout('checkout'); // Al loguearse con éxito, vamos a pagar
  };

  // --- LÓGICA DE GUARDADO (MockAPI) ---
  const procesarCompra = async (orden) => {
    try {
      // 1. Agregamos la orden al historial del usuario
      const historialOrdenes = user.orders ? [...user.orders, orden] : [orden];
      
      const usuarioActualizado = { 
        ...user, 
        orders: historialOrdenes 
      };

      // 2. Enviamos el PUT a MockAPI (Actualizar usuario)
      // URL BASE DE USERS 
      const urlApi = `https://693ccdecb762a4f15c417f95.mockapi.io/users/${user.id}`; 
      
      await fetch(urlApi, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(usuarioActualizado)
      });
      
      // 3. Éxito: Limpiamos todo
      setUser(usuarioActualizado); // Actualizamos la memoria local
      alert(`¡Reserva confirmada! Gracias ${user.name} 🎒`);
      setCarrito([]);
      setMostrarCarrito(false);
      setPasoCheckout('carrito');

    } catch (error) {
      console.error(error);
      alert("Error al guardar la reserva. Revisa la consola.");
    }
  };

  // --- VISTA (RENDER) ---
  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>Wild & Fun Adventure 🏔️</h1>
          {user ? (
             <p>Hola, <strong>{user.name}</strong> | <span onClick={() => setUser(null)} style={{cursor:'pointer', textDecoration:'underline'}}>Cerrar Sesión</span></p>
          ) : (
             <p>Explora. Sueña. Descubre.</p>
          )}
          
          <div 
            onClick={() => { setMostrarCarrito(true); setPasoCheckout('carrito'); }} 
            style={{marginTop:'15px', background:'#e67e22', padding:'10px 20px', borderRadius:'30px', display:'inline-block', cursor:'pointer', color:'white', fontWeight:'bold'}}
          >
            🛒 Carrito: {carrito.reduce((acc, item) => acc + item.cantidad, 0)} items
          </div>
        </div>
      </header>

      {/* --- EL MODAL COMPARTIDO --- */}
      {mostrarCarrito && (
        <div className="carrito-overlay">
          <div className="carrito-modal">
            <div className="carrito-header">
               <h2>
                 {pasoCheckout === 'carrito' && 'Tu Carrito 🛒'}
                 {pasoCheckout === 'login' && 'Identifícate 🔐'}
                 {pasoCheckout === 'checkout' && 'Confirmar Reserva 📝'}
               </h2>
               <button onClick={() => setMostrarCarrito(false)} className="btn-cerrar">X</button>
            </div>

            {/* CONTENIDO CAMBIANTE */}
            {pasoCheckout === 'carrito' && (
               <Carrito 
                 carrito={carrito}
                 agregarAlCarrito={agregarAlCarrito}
                 disminuirCantidad={disminuirCantidad}
                 eliminarProducto={eliminarProducto}
                 iniciarCheckout={iniciarCheckout} 
               />
            )}

            {pasoCheckout === 'login' && (
              <Login onLogin={handleLogin} cerrarModal={() => setMostrarCarrito(false)} />
            )}

            {pasoCheckout === 'checkout' && (
              <Checkout 
                carrito={carrito} 
                user={user} 
                procesarCompra={procesarCompra} 
                cerrarModal={() => setMostrarCarrito(false)}
              />
            )}
          </div>
        </div>
      )}

      <main className="main-content">
        <GaleriaServicios agregarAlCarrito={agregarAlCarrito} />
      </main>

      <footer className="app-footer">
        <p>© 2025 Wild & Fun Adventure</p>
      </footer>
    </div>
  );
}

export default App;