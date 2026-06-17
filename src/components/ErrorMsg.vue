<script>
export default {
  name: "ErrorMsg",
  props: {
    error: {
      type: [String, Error, Object],  // Acepta varios tipos
      default: "Unknown error"
    }
  },
  computed: {
    errorMessage() {
      // Extraer el mensaje del error según su tipo
      if (typeof this.error === 'string') return this.error;
      if (this.error?.message) return this.error.message;
      return "An error occurred";
    }
  }
}
</script>

<template>
  <!-- Contenedor centrado -->
  <div class="flex flex-col items-center justify-center h-64">
    <!-- Emoji de exclamación con animación de pulso -->
    <div class="text-6xl animate-pulse">❗</div>

    <!-- Mensaje de error -->
    <p class="mt-4 text-xl text-red-600 font-semibold">Error:</p>
    <p class="mt-2 text-gray-700">{{ errorMessage }}</p>
  </div>
</template>
