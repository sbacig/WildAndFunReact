import { useState, useEffect } from 'react';
import { Container, Row, Col, Pagination } from 'react-bootstrap';
import { Helmet } from 'react-helmet-async';
import api from '../api/axiosConfig';
import ProductCard from '../components/Products/ProductCard';
import SearchBar from '../components/Products/SearchBar';
import Layout from '../components/Layout/Layout';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [filter, setFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Mostramos 6 productos por página

  // Cargamos los productos desde MockAPI al iniciar.
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        setProducts(response.data);
      } catch (error) {
        console.error("Error cargando productos", error);
      }
    };
    fetchProducts();
  }, []);

  // Lógica de filtrado (Búsqueda)
  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(filter.toLowerCase()) || 
    p.category.toLowerCase().includes(filter.toLowerCase())
  );

  // Lógica de paginación
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  return (
    <Layout>
      {/* Helmet mejora el SEO cambiando el título dinámicamente */}
      <Helmet>
        <title>Inicio | Wild & Fun Adventure</title>
        <meta name="description" content="El mejor equipo para tu aventura outdoor." />
      </Helmet>

      <Container>
        <h2 className="mb-4 text-center">Nuestros Productos</h2>
        <div className="d-flex justify-content-center">
            <div style={{maxWidth: '500px', width: '100%'}}>
                <SearchBar onSearch={setFilter} />
            </div>
        </div>

        <Row>
          {currentItems.map(product => (
            <Col key={product.id} md={4} sm={6} className="mb-4">
              <ProductCard product={product} />
            </Col>
          ))}
        </Row>
        
        {/* Paginador visual */}
        {totalPages > 1 && (
            <Pagination className="justify-content-center mt-4">
            {[...Array(totalPages)].map((_, index) => (
                <Pagination.Item 
                    key={index + 1} 
                    active={index + 1 === currentPage}
                    onClick={() => setCurrentPage(index + 1)}
                >
                {index + 1}
                </Pagination.Item>
            ))}
            </Pagination>
        )}
      </Container>
    </Layout>
  );
};

export default HomePage;