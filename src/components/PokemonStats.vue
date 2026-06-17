<script>
export default {
  name: "PokemonStats",
  props: {
    stats: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      animated: false  // Controla si las barras están animadas
    }
  },
  computed: {
    totalStats() {
      return this.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    }
  },
  methods: {
    getStatColor(value) {
      if (value >= 100) return 'bg-green-500';
      if (value >= 70) return 'bg-blue-500';
      if (value >= 50) return 'bg-yellow-500';
      return 'bg-red-500';
    },
    getStatWidth(value) {
      // Si no está animado, retornar 0 (barras vacías)
      if (!this.animated) return 0;
      // Si está animado, retornar el ancho real
      return Math.min((value / 255) * 100, 100);
    }
  },
  mounted() {
    // Iniciar la animación después de un pequeño delay
    // para que Vue tenga tiempo de renderizar el DOM
    setTimeout(() => {
      this.animated = true;
    }, 100);
  }
}
</script>

<template>
  <div class="p-4 bg-gray-600 rounded-lg shadow-xl">
    <h3 class="text-2xl font-bold mb-4 text-orange-300">📊 Estadísticas</h3>

    <div class="bg-gray-800 p-4 rounded-lg shadow-inner shadow-black mb-4">
      <p class="text-center text-2xl font-bold text-white">
        Total de puntos: {{ totalStats }}
      </p>
    </div>

    <div class="space-y-3">
      <div v-for="stat in stats" :key="stat.stat.name" class="bg-gray-700 p-3 rounded-lg shadow">
        <div class="flex justify-between mb-1">
          <span class="font-semibold capitalize text-sm text-gray-300">
            {{ stat.stat.name.replace('-', ' ') }}</span>
          <span class="font-bold text-gray-300">{{ stat.base_stat }}</span>
        </div>

        <div class="w-full bg-gray-600 rounded-full h-3">
          <div
            :class="`${getStatColor(stat.base_stat)} h-3 rounded-full transition-all duration-1000`"
            :style="`width: ${getStatWidth(stat.base_stat)}%`"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>
