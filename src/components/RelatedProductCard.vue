<script setup>
defineProps({
  product: { type: Object, required: true },
});
</script>

<template>
  <router-link :to="`/products/${product.id}`" class="related-card">
    <div class="related-image-wrapper">
      <img :src="product.imageUrl" :alt="product.name" class="related-image" />
    </div>
    <div class="related-meta">
      <h4 class="related-card-title">{{ product.name }}</h4>
      <span class="related-card-price">{{ product.price }} €</span>
    </div>
  </router-link>
</template>

<style scoped>
.related-card {
  background: #fff;
  border: 1px solid #eef0f2;
  border-radius: 12px;
  padding: 0.75rem;
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  transition: transform 0.2s;
}

.related-card:active {
  transform: scale(0.97);
}

.related-image-wrapper {
  width: 100%;
  height: 90px;
  background-color: #fdfdfd;
  border-radius: 8px;
  overflow: hidden;
}

.related-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.related-meta {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.related-card-title {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--dark);
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.related-card-price {
  font-size: 0.85rem;
  font-weight: 700;
  color: #6f42c1;
}
</style>
