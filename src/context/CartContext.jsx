import { createContext, useState, useContext } from 'react';

// Contexto para manejar el carrito de compras globalmente.
const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Agregamos producto. Si ya existe, podríamos sumar cantidad, pero aquí lo haremos simple.
  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // Eliminamos un producto específico filtrando por su ID.
  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  // Vaciamos el carrito completo, ideal para después de comprar.
  const clearCart = () => {
    setCart([]);
  };

  // Calculamos el total sumando los precios de lo que hay en el carrito.
  const total = cart.reduce((acc, item) => acc + Number(item.price), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
};