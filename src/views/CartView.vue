<script setup>
import useCartPage from "../composables/useCartPage";
import CartItem from "../components/CartItem.vue";
import CartSummary from "../components/CartSummary.vue";

const {
    cartStore,
    validationInProcess,
    validationError,
    isSubmitting,
    handleCheckout
} = useCartPage();

</script>

<template>
    <div class="cart-view">
        <h1 class="title-section">Mi Carrito</h1>
        <div v-if="validationInProcess" class="loading-state">
            <p>Validando productos...</p>
        </div>

        <div v-else-if="validationError" class="error-state">
            <p class="error-msg">{{ validationError }}</p>
        </div>

        <div v-else-if="cartStore.items.length === 0" class="empty-cart">
            <i class="fas fa-shopping-basket empty-icon"></i>
            <p>Carrito vacío</p>
            <router-link to="/" class="btn btn--cta start-shopping">Ir a la tienda</router-link>
        </div>

        <div v-else class="cart-content">
            <div class="cart-items-list">
                <CartItem
                    v-for="item in cartStore.items"
                    :key="item.id"
                    :item="item"
                    @increment="cartStore.addProduct(item)"
                    @decrement="cartStore.decrementProduct(item.id)"
                />
            </div>
            <CartSummary
                :total-items="cartStore.totalItems"
                :total-price="cartStore.totalPrice"
                :is-submitting="isSubmitting"
                @checkout="handleCheckout"
            />
        </div>
    </div>
</template>

<style scoped>
.cart-view {
    display: flex;
    flex-direction: column;
    height: 100%;
}

/* carro vacío */
.empty-cart {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    color: var(--grey);
}

.empty-icon {
    font-size: 3rem;
    color: var(--grey-light);
}

.start-shopping {
    margin-top: 1rem;
    text-decoration: none;
}

/* Contenido del carrito */
.cart-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    flex: 1;
    justify-content: space-between;
}

.cart-items-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    overflow-y: auto;
    flex: 1;
    padding-right: 4px;
}
</style>
