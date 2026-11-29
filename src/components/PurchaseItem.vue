<script setup>
defineProps({
  item: { type: Object, required: true },
});
</script>

<template>
  <div class="purchase-item">
    <img :src="item.imageUrl" :alt="item.name" class="product-img" />
    <div class="product-info">
      <h3 class="product-name">{{ item.name }}</h3>
      <p class="product-price">{{ item.price.toFixed(2) }} €</p>
    </div>
    <div class="product-quantity">
      <span>Cantidad: {{ item.quantity }}</span>
    </div>
  </div>
</template>

<style scoped>
.purchase-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #ffffff;
  border-radius: 8px;
  padding: 1rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  border: 1px solid #f0f0f0;
}

.product-img {
  width: 55px;
  height: 55px;
  object-fit: cover;
  border-radius: 6px;
}

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.product-name {
  font-size: 0.85rem;
  font-weight: 600;
  color: #333;
  margin: 0 0 0.3rem 0;
}

.product-price {
  font-size: 0.8rem;
  font-weight: 700;
  color: #000;
  margin: 0;
}

.product-quantity {
  font-size: 0.8rem;
  font-weight: 600;
  color: #555;
}
</style>
