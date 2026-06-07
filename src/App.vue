<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div>
    <nav class="navbar">
      <RouterLink class="brand" to="/">Inventario de Libros</RouterLink>
      <div class="links">
        <RouterLink to="/">Lista</RouterLink>
        <RouterLink to="/nuevo">Nuevo libro</RouterLink>
      </div>
    </nav>

    <main class="container">
      <RouterView />
    </main>
  </div>
</template>
