<script>
export default {
  name: "NotFound",
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-900">
    <div class="text-center">
      <p class="text-2xl text-gray-300 mb-8">Lo sentimos...</p>
      <h1 class="text-9xl font-bold text-gray-600">404</h1>
      <p class="text-2xl text-gray-300 mb-8">Página no encontrada</p>
      <router-link
        to="/"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
      >
        ← Volver al inicio
      </router-link>
    </div>
  </div>
</template>

<style></style>
