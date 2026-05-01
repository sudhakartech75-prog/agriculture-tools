import { API_BASE, endpoints } from './api.js';
export async function getProducts() {
  const res = await fetch(`${API_BASE}${endpoints.products}`);
  return res.json();
}