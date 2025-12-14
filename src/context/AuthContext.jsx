import { createContext, useState, useContext, useEffect } from 'react';

// Creamos el contexto para saber en toda la app si alguien está logueado.
const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  // Inicializamos el estado buscando si ya había un usuario guardado en el navegador.
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Función para simular el login. Guardamos en localStorage para que no se pierda al recargar.
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // Función para salir. Borramos todo rastro del usuario.
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};