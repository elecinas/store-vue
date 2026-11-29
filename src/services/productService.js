import { API_URL } from "./api";

export const fetchProductsAPI = async () => {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : data.items || [];
};

export const getProduct = async (id) => {
  try {
    const res = await fetch(`${API_URL}/products/${id}`);
    if (!res.ok) throw new Error("Error en la petición del servidor");
    const product = await res.json();
    return product;
  } catch (e) {
    throw new Error(`Error: ${e}`);
  }
};

// una página del listado (para la Home con "Mostrar más")
export const fetchProductsPage = async (limit, offset) => {
  const response = await fetch(
    `${API_URL}/products?limit=${limit}&offset=${offset}`,
  );
  if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
  return response.json();
};

//productos de una categoría (para "Productos relacionados")
export const fetchProductsByCategory = async (category, limit = 50) => {
  const response = await fetch(
    `${API_URL}/products?category=${encodeURIComponent(category)}&limit=${limit}`,
  );
  if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
  const data = await response.json();
  return data.items;
};
