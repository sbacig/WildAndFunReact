import axios from 'axios';

// Aquí configuramos la base de nuestra conexión para no repetir la URL mil veces.

const api = axios.create({
  baseURL: 'https://https://693ccdecb762a4f15c417f95.mockapi.io', 
});

export default api;