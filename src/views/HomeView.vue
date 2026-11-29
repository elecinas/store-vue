<script setup>
import { onMounted } from 'vue';
import { useProducts } from '../composables/useProducts';
import ProductCard from '../components/ProductCard.vue';

const { 
  products, 
  loading, 
  error, 
  total, 
  loadInitialProducts, 
  loadMoreProducts 
} = useProducts();

onMounted(() => {
  loadInitialProducts();
});

</script>
<template>
  <div class="home-view">
    <div v-if="error" class="error-message">{{ error }}</div>
    <div class="products-container">     
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
    <div v-if="loading" class="spinner">Cargando productos...</div>
    <button 
      v-if="products.length < total" 
      @click="loadMoreProducts" 
      :disabled="loading"
      class="btn btn-load-more"
    >
      {{ loading ? 'Cargando...' : 'Mostrar más' }}
    </button>
  </div>
</template>
<style scoped>

h1, button {
    margin: 2rem auto;
}

h1 {
    text-align: center;
}

.products-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    padding: 1rem 0;
}
</style>
