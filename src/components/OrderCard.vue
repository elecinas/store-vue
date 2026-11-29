<script setup>
defineProps({
  order: { type: Object, required: true },
});
</script>

<template>
  <router-link :to="`/purchases/${order.id}`" class="order-card">
    <div class="order-info">
      <span class="order-id">Pedido #{{ order.id }}</span>
      <span class="order-items">{{ order.items.length }} artículo(s)</span>
    </div>
    <i class="fas fa-chevron-right chevron-icon"></i>
  </router-link>
</template>

<style scoped>
.order-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.25rem;
  background: #fff;
  border: 1px solid #eef0f2;
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(0,0,0,0.01);
}

.order-card:hover {
  border-color: var(--primary-color, #42b983);
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

.order-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.order-id {
  font-weight: 600;
  color: var(--dark, #2c3e50);
  font-size: 0.95rem;
}

.order-items {
  font-size: 0.85rem;
  color: var(--grey, #7f8c8d);
}

.chevron-icon {
  color: #cbd5e1;
  transition: color 0.2s ease;
}

.order-card:hover .chevron-icon {
  color: var(--primary-color, #42b983);
}
</style>
