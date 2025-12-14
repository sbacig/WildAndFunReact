import { Card, Button } from 'react-bootstrap';
import { useCart } from '../../context/CartContext';
import { toast } from 'react-toastify';
import styled from 'styled-components';

// Estilizamos la imagen para que siempre tenga el mismo tamaño y no rompa la tarjeta.
const ProductImage = styled(Card.Img)`
  height: 200px;
  object-fit: cover;
`;

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(product);
    // Notificación visual de éxito al agregar.
    toast.success(`¡${product.name} agregado al carrito!`);
  };

  return (
    <Card className="h-100 shadow-sm">
      <ProductImage variant="top" src={product.image} alt={product.name} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{product.name}</Card.Title>
        <Card.Text className="text-muted flex-grow-1">
            {/* Cortamos la descripción si es muy larga */}
          {product.description.substring(0, 80)}...
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="h5 mb-0 text-success">${product.price}</span>
          <Button variant="outline-primary" onClick={handleAdd}>
            Agregar
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;