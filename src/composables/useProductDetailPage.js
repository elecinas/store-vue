import { ref } from "vue";
import {
  getProduct,
  fetchProductsByCategory,
} from "../services/productService";

export default function useProductDetailPage() {
  const product = ref(null);
  const loading = ref(true);
  const error = ref(null);

  const relatedProducts = ref([]);
  const relatedLoading = ref(false);

  const fetchRelatedProducts = async (currentProduct) => {
    if (!currentProduct || !currentProduct.category) return;
    relatedLoading.value = true;

    try {
      const sameCategory = await fetchProductsByCategory(
        currentProduct.category,
      );

      // quitamos el producto que estamos viendo
      const filtered = sameCategory.filter((p) => p.id !== currentProduct.id);

      // mezclamos y nos quedamos con 3
      const shuffled = filtered.sort(() => Math.random() - 0.5);
      relatedProducts.value = shuffled.slice(0, 3);
    } catch (error) {
      console.error("Error cargando productos relacionados:", error);
    } finally {
      relatedLoading.value = false;
    }
  };

  const loadPage = async (id) => {
    //reinicia el estado cada vez que se carga un producto
    loading.value = true;
    error.value = null;
    product.value = null;

    try {
      product.value = await getProduct(id);
    } catch (e) {
      error.value = "No se ha podido cargar el producto";
      console.error(e);
    } finally {
      loading.value = false;
    }

    if (product.value) {
      await fetchRelatedProducts(product.value);
    }
  };

  return {
    product,
    loading,
    error,

    relatedProducts,
    relatedLoading,
    fetchRelatedProducts,
    loadPage,
  };
}
