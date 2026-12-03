export const API = "http://localhost:5000/api";

export function formatPrice(amount) {
  return "₦" + amount.toLocaleString();
}