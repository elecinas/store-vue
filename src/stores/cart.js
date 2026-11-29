import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";

const STORAGE_KEY = "cart";

// lee el carrito guardado; si no hay o está corrupto, empieza vacío
const loadSavedItems = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

export const useCartStore = defineStore("cart", () => {
  //estado
  const items = ref(loadSavedItems());

  // cada vez que cambia el carrito (también la cantidad de un producto), se guarda
  watch(
    items,
    (newItems) => localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems)),
    { deep: true },
  );

  const addProduct = (product) => {
    const existProduct = items.value.find((item) => item.id === product.id);

    if (existProduct) {
      if (existProduct.quantity < product.stock) {
        existProduct.quantity++;
      }
    } else {
      items.value.push({ ...product, quantity: 1 });
    }
  };

  const decrementProduct = (productId) => {
    const existProduct = items.value.find((item) => item.id === productId);
    if (existProduct) {
      if (existProduct.quantity > 1) {
        existProduct.quantity--;
      } else {
        removeProduct(productId);
      }
    }
  };

  //elimina producto del todo
  const removeProduct = (productId) => {
    items.value = items.value.filter((item) => item.id !== productId);
  };

  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0);
  });

  const totalPrice = computed(() => {
    return items.value.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  });

  const clearCart = () => {
    items.value = [];
  };

  return {
    items,
    addProduct,
    decrementProduct,
    removeProduct,
    totalItems,
    totalPrice,
    clearCart,
  };
});
