import { useState, useEffect } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import { FaEdit, FaTrash, FaPlus } from 'react-icons/fa';
import { toast } from 'react-toastify';
import api from '../api/axiosConfig';
import Layout from '../components/Layout/Layout';
import ProductForm from '../components/Admin/ProductForm';
import DeleteModal from '../components/Admin/DeleteModal';

const AdminPage = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null); // Producto siendo editado
  const [showForm, setShowForm] = useState(false); // Mostrar/ocultar form
  
  // Estados para el modal de borrado
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // Cargar productos
  const loadProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (error) {
      toast.error("Error al cargar productos.");
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  // Manejar creación o edición
  const handleFormSubmit = async (data) => {
    try {
      if (editingProduct) {
        // PUT para editar
        await api.put(`/products/${editingProduct.id}`, data);
        toast.success("Producto actualizado");
      } else {
        // POST para crear
        await api.post('/products', data);
        toast.success("Producto creado");
      }
      loadProducts(); // Recargar tabla
      setShowForm(false);
      setEditingProduct(null);
    } catch (error) {
      toast.error("Error al guardar.");
    }
  };

  // Preparar eliminación
  const confirmDelete = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  // Ejecutar eliminación
  const handleDelete = async () => {
    if (!productToDelete) return;
    try {
      await api.delete(`/products/${productToDelete.id}`);
      toast.success("Producto eliminado");
      loadProducts();
      setShowDeleteModal(false);
    } catch (error) {
      toast.error("Error al eliminar.");
    }
  };

  return (
    <Layout>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Panel de Administración</h2>
          <Button onClick={() => { setShowForm(true); setEditingProduct(null); }}>
            <FaPlus /> Nuevo Producto
          </Button>
        </div>

        {/* Renderizado condicional del formulario */}
        {showForm && (
          <ProductForm 
            initialData={editingProduct} 
            onSubmit={handleFormSubmit} 
            onCancel={() => setShowForm(false)} 
          />
        )}

        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>${p.price}</td>
                <td>{p.category}</td>
                <td>
                  <Button variant="warning" size="sm" className="me-2" onClick={() => {
                    setEditingProduct(p);
                    setShowForm(true);
                  }}>
                    <FaEdit />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => confirmDelete(p)}>
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        <DeleteModal 
          show={showDeleteModal} 
          handleClose={() => setShowDeleteModal(false)}
          handleConfirm={handleDelete}
          productName={productToDelete?.name}
        />
      </Container>
    </Layout>
  );
};

export default AdminPage;