import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Este componente actúa como un guardia de seguridad.
// Si no estás logueado, te manda directo al login y no te deja ver la página protegida.
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;