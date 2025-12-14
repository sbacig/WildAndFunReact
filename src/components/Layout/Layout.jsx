import Header from './Header';
import Footer from './Footer';
import { ToastContainer } from 'react-toastify';

// Este componente envuelve todas las páginas para que siempre tengan Header, Footer
// y el contenedor de notificaciones (Toastify) listo para usar.
const Layout = ({ children }) => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <main className="flex-grow-1 py-4">
        {children}
      </main>
      <Footer />
      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default Layout;