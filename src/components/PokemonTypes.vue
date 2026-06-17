<script>
export default {
  name: "PokemonTypes",
  props: {
    types: {
      type: Array,
      required: true
    },
    weight: {
      type: Number,
      required: true
    },
    height: {
      type: Number,
      required: true
    }
  },
  computed: {
    typeColors() {
      const colors = {
        normal: 'bg-gray-400',
        fire: 'bg-red-500',
        water: 'bg-blue-500',
        electric: 'bg-yellow-400',
        grass: 'bg-green-500',
        ice: 'bg-blue-200',
        fighting: 'bg-red-700',
        poison: 'bg-purple-500',
        ground: 'bg-yellow-600',
        flying: 'bg-indigo-400',
        psychic: 'bg-pink-500',
        bug: 'bg-green-400',
        rock: 'bg-yellow-700',
        ghost: 'bg-purple-700',
        dragon: 'bg-indigo-700',
        dark: 'bg-gray-800',
        steel: 'bg-gray-500',
        fairy: 'bg-pink-300'
      };
      return colors;
    }
  }
}
</script>

<template>
  <div class="p-4 bg-gray-600 rounded-lg shadow-xl">
    <h3 class="text-2xl font-bold mb-4 text-green-300">📋 Información General</h3>

    <div class="space-y-4">
      <!-- Tipos -->
      <div class="bg-gray-700 p-4 rounded-lg shadow">
        <h4 class="font-bold mb-2 text-gray-200">Tipos</h4>
        <div class="flex gap-2">
          <span
            v-for="type in types"
            :key="type.type.name"
            :class="`${typeColors[type.type.name] || 'bg-gray-400'} text-white px-4 py-2 rounded-full text-sm font-bold capitalize`"
          >
            {{ type.type.name }}
          </span>
        </div>
      </div>

      <!-- Peso y Altura -->
      <div class="bg-gray-700 p-4 rounded-lg shadow">
        <h4 class="font-bold mb-2 text-gray-200">Medidas</h4>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <p class="text-gray-300 text-sm">Peso</p>
            <p class="text-2xl font-bold text-white">{{ (weight / 10).toFixed(1) }} kg</p>
          </div>
          <div>
            <p class="text-gray-300 text-sm">Altura</p>
            <p class="text-2xl font-bold text-white">{{ (height / 10).toFixed(1) }} m</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
