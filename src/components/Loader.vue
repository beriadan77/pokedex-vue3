<script>
export default {
  name: "Loader"
}
</script>

<template>
  <!-- Contenedor centrado -->
  <div class="flex flex-col items-center justify-center h-64">
    <!-- Emoji de reloj de arena con animación de giro -->
    <div class="text-5xl animate-spin">⏳</div>

    <!-- Texto de carga -->
    <p class="mt-4 text-xl text-gray-400 font-semibold animate-pulse">Loading data...</p>
  </div>
</template>
