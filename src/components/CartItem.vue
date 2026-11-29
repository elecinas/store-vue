<script setup>
defineProps({
  item: { type: Object, required: true },
});

// eventos que el componente "avisa" hacia fuera;
// quien lo usa decide qué hacer con ellos
defineEmits(["increment", "decrement"]);
</script>

<template>
  <div class="cart-item-card">
    <img :src="item.imageUrl" :alt="item.name" class="item-img" />
    <div class="item-details">
      <h3 class="item-name line-clamp-1">{{ item.name }}</h3>
      <p class="item-price">{{ item.price }} €</p>
    </div>
    <div class="quantity-controls">
      <button @click="$emit('decrement')" class="qty-btn" aria-label="Quitar una unidad">
        <i class="fas fa-minus"></i>
      </button>
      <span class="qty-number">{{ item.quantity }}</span>
      <button @click="$emit('increment')" class="qty-btn" aria-label="Añadir una unidad">
        <i class="fas fa-plus"></i>
      </button>
    </div>
  </div>
</template>

<style scoped>
.cart-item-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #fdfdfd;
  border: 1px solid #f0f0f0;
  padding: 0.75rem;
  border-radius: 12px;
}

.item-img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
}

.item-details {
  flex: 1;
}

.item-name {
  font-size: 0.95rem;
  color: var(--dark);
  font-weight: 600;
  margin-bottom: 0.2rem;
}

.item-price {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--primary-color);
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-left: auto;
}

/* El botón circular */
.qty-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: none;
  background-color: #8fae9f;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.qty-btn:hover {
  background-color: var(--primary-color, #42b983);
}

/* numero cantidad */
.qty-number {
  font-weight: bold;
  font-size: 0.95rem;
  color: var(--dark);
  min-width: 16px;
  text-align: center;
}
</style>
