import { API_URL, checkUnauthorized } from "./api";

export const fetchOrderDetailsAPI = async (purchaseId, token) => {
    const response = await fetch(`${API_URL}/cart/purchases/${purchaseId}`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
        }
    });

    checkUnauthorized(response);
    if (!response.ok) {
        throw new Error(`Error al recuperar el pedido: ${response.status}`);
    }

    return response.json();
};

export const fetchUserPurchasesAPI = async (token) => {
  const response = await fetch(`${API_URL}/cart/purchases`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  checkUnauthorized(response);
  if (!response.ok) {
    throw new Error("No se ha podido cargar el historial");
  }

  return response.json();
};