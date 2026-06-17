<script>
export default {
  name: "PokemonAbilities",
  props: {
    abilities: {
      type: Array,
      required: true
    }
  }
}
</script>

<template>
  <div class="p-4 bg-gray-600 rounded-lg shadow-xl">
    <h3 class="text-2xl font-bold mb-4 text-purple-300">🎯 Habilidades</h3>

    <div class="space-y-3">
      <div
        v-for="ability in abilities"
        :key="ability.ability.name"
        class="bg-gray-700 p-4 rounded-lg shadow border-l-8 border-purple-500"
      >
        <h4 class="font-bold text-lg capitalize mb-1 text-gray-200">
          {{ ability.ability.name.replace('-', ' ') }}
        </h4>
        <p v-if="ability.is_hidden" class="text-sm text-purple-300">
          ⭐ Habilidad Oculta
        </p>
      </div>
    </div>
  </div>
</template>
