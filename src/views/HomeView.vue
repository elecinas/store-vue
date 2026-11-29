<script setup>
import { onMounted } from 'vue';
import { useProducts } from '../composables/useProducts';
import StarRating from '../components/StarRating.vue';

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
      <router-link 
        v-for="product in products" 
        :key="product.id" 
        :to="`/products/${product.id}`" 
        class="product-card"
      >
        <img :src="product.imageUrl" :alt="product.name" class="product-image" /> 
        <h2 class="product-title">{{ product.name }}</h2>
        <span class="product-price">{{ product.price }}€</span>
        <StarRating :rating="product.rating" />
      </router-link>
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

.product-card {
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: inherit;
    height: 100%;
    /* (Grid) */
}

.product-image {
    width: 100%;
    height: 150px;
    object-fit: cover;
    /* 'contain' */
    object-position: center;
    border-radius: 1rem;
}

.product-title {
    font-size: .75rem;
    margin: .5em 0;
}

.product-price {
    font-weight: bolder;
}

/* separación de las estrellas en la tarjeta (se aplica a la raíz del componente) */
.star-rating {
    margin-top: 0.2rem;
}
</style>