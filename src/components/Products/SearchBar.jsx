import { Form, InputGroup } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';

// Componente simple para filtrar. Recibe la función que actualiza el filtro en el padre.
const SearchBar = ({ onSearch }) => {
  return (
    <InputGroup className="mb-4">
      <InputGroup.Text>
        <FaSearch />
      </InputGroup.Text>
      <Form.Control
        placeholder="Buscar por nombre o categoría..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </InputGroup>
  );
};

export default SearchBar;