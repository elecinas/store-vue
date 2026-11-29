<script setup>
import StarRating from "./StarRating.vue";

// recibe el producto entero: así la tarjeta decide qué datos muestra
defineProps({
  product: { type: Object, required: true },
});
</script>

<template>
  <router-link :to="`/products/${product.id}`" class="product-card">
    <img :src="product.imageUrl" :alt="product.name" class="product-image" />
    <h2 class="product-title">{{ product.name }}</h2>
    <span class="product-price">{{ product.price }} €</span>
    <StarRating :rating="product.rating" />
  </router-link>
</template>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  height: 100%;
}

.product-image {
  width: 100%;
  height: 150px;
  object-fit: cover;
  object-position: center;
  border-radius: 1rem;
}

.product-title {
  font-size: 0.75rem;
  margin: 0.5em 0;
}

.product-price {
  font-weight: bolder;
}

/* separación de las estrellas (se aplica a la raíz del componente StarRating) */
.star-rating {
  margin-top: 0.2rem;
}
</style>
