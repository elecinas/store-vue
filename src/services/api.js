// dirección base de la API, definida en el archivo .env
export const API_URL = import.meta.env.VITE_API_URL;

// Qué hacer cuando la API responde 401 (sesión caducada o no válida).
// Los servicios no deciden qué pasa en la app: solo avisan.
// La acción concreta (cerrar sesión, ir al login...) se registra en main.js.
let unauthorizedHandler = null;

export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

export const checkUnauthorized = (response) => {
  if (response.status === 401) {
    if (unauthorizedHandler) unauthorizedHandler();
    // cortamos aquí con un mensaje claro para quien llamó al servicio
    throw new Error("Tu sesión ha caducado");
  }
};
