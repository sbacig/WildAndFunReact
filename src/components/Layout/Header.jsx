import { Link } from 'react-router-dom';
import { Navbar, Container, Nav, Badge } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import styled from 'styled-components';

// Usamos styled-components para darle un toque personalizado al Navbar de Bootstrap.
const StyledNavbar = styled(Navbar)`
  background-color: #2c3e50; // Un color oscuro tipo montaña
`;

const Header = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  return (
    <StyledNavbar variant="dark" expand="lg">
      <Container>
        <Navbar.Brand as={Link} to="/">Wild & Fun Adventure</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            
            {/* Si es admin (simulado), mostramos panel */}
            {user && <Nav.Link as={Link} to="/admin">Administrar</Nav.Link>}

            <Nav.Link as={Link} to="/cart" className="position-relative">
              <FaShoppingCart size={20} />
              {/* Mostramos el contador del carrito si hay cosas */}
              {cart.length > 0 && (
                <Badge bg="warning" className="position-absolute top-0 start-100 translate-middle">
                  {cart.length}
                </Badge>
              )}
            </Nav.Link>

            {user ? (
              <>
                <span className="text-light ms-3 me-2">Hola, {user.name}</span>
                <Nav.Link onClick={logout}><FaSignOutAlt /> Salir</Nav.Link>
              </>
            ) : (
              <Nav.Link as={Link} to="/login"><FaUser /> Ingresar</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </StyledNavbar>
  );
};

export default Header;