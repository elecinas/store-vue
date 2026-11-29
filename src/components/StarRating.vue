<script setup>
import { getStarClass } from "../helpers/stars";

// "props": los datos que recibe el componente desde fuera
defineProps({
  rating: { type: Number, default: 0 },
});
</script>

<template>
  <div class="star-rating">
    <i
      v-for="n in 5"
      :key="n"
      :class="['star-icon', getStarClass(rating, n)]"
    ></i>
    <span class="rating-number">({{ rating }})</span>
  </div>
</template>

<style scoped>
.star-rating {
  display: flex;
  align-items: center;
  gap: 0.2rem;
}

/* --star-color permite que cada vista elija el color de las estrellas;
   si no lo define, se usa el color principal */
.star-icon {
  color: var(--star-color, var(--primary-color));
  font-size: 0.85rem;
}

.rating-number {
  font-size: 0.75rem;
  color: var(--grey);
  margin-left: 0.3rem;
}
</style>
