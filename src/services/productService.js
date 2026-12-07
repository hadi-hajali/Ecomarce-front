const API_URL = "http://127.0.0.1:8000/api/products";

// Get all products
export async function getProducts() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result = await response.json();

  const products = result.data ?? result;

  if (!Array.isArray(products)) {
    throw new Error("Invalid products response");
  }

  return products;
}

// Get one product by ID
export async function getProductById(id) {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  const result = await response.json();

  return result.data ?? result;
}