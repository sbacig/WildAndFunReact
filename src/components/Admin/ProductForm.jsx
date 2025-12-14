import { useState, useEffect } from 'react';
import { Form, Button } from 'react-bootstrap';

// Formulario que sirve tanto para CREAR como para EDITAR.
const ProductForm = ({ onSubmit, initialData, onCancel }) => {
  // Estado inicial del formulario
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    category: '',
    image: '',
  });

  // Si nos llegan datos iniciales (modo edición), rellenamos el form.
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validaciones simples antes de enviar
    if (formData.description.length < 10) {
        alert("La descripción debe tener al menos 10 caracteres.");
        return;
    }
    if (Number(formData.price) <= 0) {
        alert("El precio debe ser mayor a 0.");
        return;
    }
    onSubmit(formData);
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-4 border p-4 rounded bg-light">
      <h4>{initialData ? 'Editar Producto' : 'Nuevo Producto'}</h4>
      <Form.Group className="mb-3">
        <Form.Label>Nombre (Obligatorio)</Form.Label>
        <Form.Control name="name" value={formData.name} onChange={handleChange} required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Precio (Mayor a 0)</Form.Label>
        <Form.Control type="number" name="price" value={formData.price} onChange={handleChange} required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Categoría</Form.Label>
        <Form.Control name="category" value={formData.category} onChange={handleChange} required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>URL Imagen</Form.Label>
        <Form.Control name="image" value={formData.image} onChange={handleChange} required />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Descripción (Mín 10 chars)</Form.Label>
        <Form.Control as="textarea" name="description" value={formData.description} onChange={handleChange} required />
      </Form.Group>
      
      <Button variant="primary" type="submit" className="me-2">Guardar</Button>
      <Button variant="secondary" onClick={onCancel}>Cancelar</Button>
    </Form>
  );
};

export default ProductForm;