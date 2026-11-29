<script setup>
defineProps({
  totalItems: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  isSubmitting: { type: Boolean, default: false },
});

defineEmits(["checkout"]);
</script>

<template>
  <div class="cart-summary">
    <div class="summary-row">
      <span>Productos totales:</span>
      <strong>{{ totalItems }}</strong>
    </div>
    <div class="summary-row total-row">
      <span>Total a pagar:</span>
      <span class="total-amount">{{ totalPrice.toFixed(2) }} €</span>
    </div>
    <button @click="$emit('checkout')" :disabled="isSubmitting" class="btn btn--cta checkout-btn">
      {{ isSubmitting ? "Procesando..." : "Tramitar Pedido" }}
    </button>
  </div>
</template>

<style scoped>
.cart-summary {
  background: #f9f9f9;
  border-radius: 16px;
  padding: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  border: 1px solid #eee;
  margin-top: auto;
  margin-bottom: 48px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
  color: var(--grey-dark);
}

.total-row {
  border-top: 1px solid #e0e0e0;
  padding-top: 0.7rem;
  margin-top: 0.3rem;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--dark);
}

.total-amount {
  color: var(--dark);
  font-size: 1.2rem;
  font-weight: 800;
}

.checkout-btn {
  width: 100%;
  height: 45px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1rem;
  margin-top: 0.5rem;
}
</style>
