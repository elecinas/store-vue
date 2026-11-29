<script setup>
import NavBar from "./components/NavBar.vue";
</script>

<template>
  <main class="main">
    <router-view />
  </main>

  <NavBar />
</template>

<style scoped>
.main {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 1rem 4.5rem 1rem;
}
</style>
