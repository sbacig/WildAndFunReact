
import React, { useState, useEffect } from 'react';

// Recibimos la prop
const GaleriaServicios = ({ agregarAlCarrito }) => { 
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);

  // DEPURACIÓN: Esto nos dirá en la consola si la función llegó bien
  console.log("¿Llegó la función agregarAlCarrito?:", agregarAlCarrito ? "SÍ ✅" : "NO ❌");

  useEffect(() => {
    const obtenerDatos = async () => {
      try {
        // URL DE MOCKAPI 
        const response = await fetch('https://693ccdecb762a4f15c417f95.mockapi.io/products');
        const data = await response.json();
        setServicios(data);
        setCargando(false);
      } catch (error) {
        console.error("Error cargando servicios:", error);
        setCargando(false);
      }
    };

    obtenerDatos();
  }, []);

  if (cargando) {
    return <h3>Cargando aventuras...</h3>;
  }

  return (
    <div className="galeria-container">
      <h2>Nuestras Aventuras</h2>
      <div className="grid-servicios">
        {/* CORRECCIÓN KEY: Agregamos (servicio, index) y usamos index como respaldo */}
        {servicios.map((servicio, index) => (
          <div key={servicio.id || index} className="card-servicio">
            <img src={servicio.image} alt={servicio.name} className="img-servicio" />
            <div className="info-servicio">
              <h3>{servicio.name}</h3>
              <p className="categoria">{servicio.category}</p>
              <p>{servicio.description}</p>
              <span className="precio">${servicio.price}</span>
              
              <button 
                onClick={() => {
                  if (typeof agregarAlCarrito === 'function') {
                    agregarAlCarrito(servicio);
                  } else {
                    console.error("¡Error! La función no existe. Revisa App.jsx");
                    alert("Error: No se puede agregar al carrito");
                  }
                }}
                style={{ cursor: 'pointer', backgroundColor: '#3498db', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '5px', marginTop: '10px' }}
              >
                Reservar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GaleriaServicios;