<script>
export default {
  name: "PokemonMoves",
  props: {
    moves: {
      type: Array,
      required: true
    }
  },
  computed: {
    firstTenMoves() {
      return this.moves.slice(0, 10);
    }
  }
}
</script>

<template>
  <div class="p-4 bg-gray-600 rounded-lg shadow-xl">
    <h3 class="text-2xl font-bold mb-4 text-blue-300">⚔️ Movimientos</h3>

    <div class="bg-gray-800 p-4 rounded-lg shadow-inner shadow-black mb-4">
      <p class="text-center text-sm font-bold text-white">
        Mostrando 10 de {{ moves.length }} movimientos
      </p>
    </div>

    <div class="grid grid-cols-2 gap-2">
      <div
        v-for="move in firstTenMoves"
        :key="move.move.name"
        class="bg-gray-700 px-3 py-2 rounded shadow text-sm capitalize text-gray-300"
      >
        {{ move.move.name.replace('-', ' ') }}
      </div>
    </div>
  </div>
</template>
