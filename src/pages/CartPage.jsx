import { Container, Table, Button, Alert } from 'react-bootstrap';
import { useCart } from '../context/CartContext';
import { FaTrash } from 'react-icons/fa';
import Layout from '../components/Layout/Layout';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, removeFromCart, clearCart, total } = useCart();

  return (
    <Layout>
      <Container>
        <h2>Tu Carrito de Aventuras</h2>
        {cart.length === 0 ? (
          <Alert variant="info">Tu carrito está vacío. <Link to="/">Ir a comprar</Link></Alert>
        ) : (
          <>
            <Table striped bordered hover responsive className="mt-4">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <tr key={`${item.id}-${index}`}>
                    <td>{item.name}</td>
                    <td>${item.price}</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => removeFromCart(item.id)}>
                        <FaTrash />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="d-flex justify-content-between align-items-center">
                <h3>Total: ${total}</h3>
                <div>
                    <Button variant="secondary" className="me-2" onClick={clearCart}>Vaciar Carrito</Button>
                    <Button variant="success">Finalizar Compra</Button>
                </div>
            </div>
          </>
        )}
      </Container>
    </Layout>
  );
};

export default CartPage;