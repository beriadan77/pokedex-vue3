<script>
import PokemonCard from "../../components/PokemonCard.vue";
import Loader from "../../components/Loader.vue";
import ErrorMsg from "../../components/ErrorMsg.vue";

export default {
  name: "Home",
  components: {
    PokemonCard,
    Loader,     // Componente reutilizable de carga
    ErrorMsg    // Componente reutilizable de error
  },

  data() {
    return {
      pokemons: [],
      loading: false,
      error: null,  // Guardar el error completo (objeto Error)
    };
  },

  methods: {
    async getPokemons() {
      this.loading = true;

      // ⏱️ SOLO PARA DESARROLLO: Delay artificial para ver el loader
      // Comenta esta línea en producción
      await new Promise(resolve => setTimeout(resolve, 1000));

      try {
        // 1. Obtener lista de 20 pokémon
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const data = await res.json();

        // 2. Para cada pokémon, obtener sus detalles
        for (let pokemon of data.results) {
          const detailRes = await fetch(pokemon.url);
          const detail = await detailRes.json();
          this.pokemons.push(detail);
        }
      } catch (error) {
        this.error = error;  // Guardar el error completo
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
  },

  mounted() {
    this.getPokemons();
  }
};
</script>

<template>
  <div class="container mx-auto p-4">
    <h2 class="text-4xl font-bold mb-8">Elige tu Pokémon</h2>

    <!-- Componente Loader reutilizable -->
    <Loader v-if="loading" />

    <!-- Componente ErrorMsg reutilizable -->
    <ErrorMsg v-else-if="error" :error="error" />

    <!-- Grid de Pokémon -->
    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <router-link 
        v-for="pokemon in pokemons" 
        :key="pokemon.id"
        :to="{ name: 'detail', params: { id: pokemon.id } }"
      >
        <PokemonCard :pokemon="pokemon" />
      </router-link>
    </div>
  </div>
</template>

<style></style>
