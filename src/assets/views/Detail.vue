<script>
import Loader from "../../components/Loader.vue";
import ErrorMsg from "../../components/ErrorMsg.vue";

export default {
  name: "Detail",
  components: {
    Loader,
    ErrorMsg
  },
  props: ['id'],

  data() {
    return {
      pokemon: null,
      loading: false,
      error: null  // Guardar el error completo
    }
  },

  methods: {
    async getPokemon() {
      this.loading = true;

      // ⏱️ SOLO PARA DESARROLLO: Delay artificial para ver el loader
      // Comenta esta línea en producción
      await new Promise(resolve => setTimeout(resolve, 1000));

      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${this.id}`);
        this.pokemon = await res.json();

      } catch (error) {
        this.error = error;  // Guardar el error completo
        console.error(error);

      } finally {
        this.loading = false;
      }
    },

    isActiveRoute(routeName) {
      return this.$route.name === routeName;
    }
  },

  watch: {
    // Recargar datos cuando cambia el ID en la URL
    id() {
      this.getPokemon();
    }
  },

  mounted() {
    this.getPokemon();
  }
};
</script>

<template>
  <div class="container mx-auto p-4">
    <!-- Header con botón volver -->
    <router-link to="/" class="text-gray-300 mb-4 inline-block hover:text-white">
      ← Volver a la lista
    </router-link>

    <!-- Loading: Componente reutilizable -->
    <Loader v-if="loading" />

    <!-- Error: Componente reutilizable -->
    <ErrorMsg v-else-if="error" :error="error" />

    <!-- Contenido principal -->
    <div v-else-if="pokemon" class="grid grid-cols-1 lg:grid-cols-3 gap-6">

      <!-- COLUMNA IZQUIERDA: Info del Pokémon -->
      <div class="lg:col-span-1">
        <div class="bg-gray-600 p-6 rounded-lg shadow-xl sticky top-4">
          <!-- Imagen -->
          <div class="text-center mb-4">
            <img
              :src="pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default"
              :alt="pokemon.name"
              class="w-full max-w-xs mx-auto"
            >
          </div>

          <!-- Nombre y número -->
          <div class="text-center mb-6">
            <p class="text-gray-200 text-sm">ID #{{ pokemon.id.toString().padStart(3, '0') }}</p>
            <h1 class="text-4xl font-bold capitalize">{{ pokemon.name }}</h1>
          </div>

          <!-- Navegación lateral -->
          <nav class="space-y-2">
            <router-link
              :to="{ name: 'detail-stats', params: { id: id } }"
              :class="[
                'block px-4 py-3 rounded-lg font-semibold transition',
                isActiveRoute('detail-stats')
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              ]"
            >
              📊 Estadísticas
            </router-link>

            <router-link
              :to="{ name: 'detail-abilities', params: { id: id } }"
              :class="[
                'block px-4 py-3 rounded-lg font-semibold transition',
                isActiveRoute('detail-abilities')
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              ]"
            >
              🎯 Habilidades
            </router-link>

            <router-link
              :to="{ name: 'detail-moves', params: { id: id } }"
              :class="[
                'block px-4 py-3 rounded-lg font-semibold transition',
                isActiveRoute('detail-moves')
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              ]"
            >
              ⚔️ Movimientos
            </router-link>

            <router-link
              :to="{ name: 'detail-info', params: { id: id } }"
              :class="[
                'block px-4 py-3 rounded-lg font-semibold transition',
                isActiveRoute('detail-info')
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              ]"
            >
              📋 Información
            </router-link>
          </nav>
        </div>
      </div>

      <!-- COLUMNA DERECHA: Contenido dinámico (Nested Route) -->
      <div class="lg:col-span-2">
        <router-view
          v-if="pokemon"
          :stats="pokemon.stats"
          :abilities="pokemon.abilities"
          :moves="pokemon.moves"
          :types="pokemon.types"
          :weight="pokemon.weight"
          :height="pokemon.height"
        />
      </div>

    </div>
  </div>
</template>

<style scoped>
/* Animación suave para el RouterView */
.v-enter-active,
.v-leave-active {
  transition: opacity 0.3s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
