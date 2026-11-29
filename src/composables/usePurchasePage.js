import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { fetchOrderDetailsAPI } from "../services/purchaseService";
import { validateCartAPI } from "../services/cartService";

export function usePurchasePage() {
  const route = useRoute();
  const authStore = useAuthStore();

  const purchaseId = route.params.id;
  const orderDetails = ref(null);
  const loading = ref(true);
  const error = ref(null);

  onMounted(async () => {
    try {
      const order = await fetchOrderDetailsAPI(purchaseId, authStore.token);

      // pide al servidor SOLO los productos de este pedido
      // (traducimos productId -> id, que es el formato que espera el servicio)
      const orderProducts = await validateCartAPI(
        order.items.map((item) => ({ id: item.productId, quantity: item.quantity })),
        authStore.token,
      );

      // añade nombre e imagen a cada artículo del pedido
      order.items = order.items.map((item) => {
        const info = orderProducts.find((p) => p.id === item.productId);
        return {
          ...item,
          name: info ? info.name : `Producto ${item.productId} (no disponible)`,
          imageUrl: info
            ? info.imageUrl
            : "https://placehold.co/55x55/e2e8f0/475569?text=N/A",
        };
      });

      orderDetails.value = order;
    } catch (e) {
      error.value = e.message;
      console.error("Error cargando el pedido:", e);
    } finally {
      loading.value = false;
    }
  });

  return {
    purchaseId,
    orderDetails,
    loading,
    error,
  };
}