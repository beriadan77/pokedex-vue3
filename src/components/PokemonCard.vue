<script>
export default {
  props: {
    pokemon: {
      type: Object,
      required: true
    }
  }
}
</script>

<template>
  <div class="border-4 border-orange-500 p-4 rounded-lg shadow-md shadow-black hover:scale-105 hover:shadow-2xl hover:shadow-black duration-300 transition-all">
    <img :src="pokemon.sprites.front_default" :alt="pokemon.name" class="w-32 mx-auto">
    <h2 class="text-2xl capitalize">{{ pokemon.name }}</h2>
    <p class="text-gray-500">ID: {{ pokemon.id }}</p>
  </div>
  </template>