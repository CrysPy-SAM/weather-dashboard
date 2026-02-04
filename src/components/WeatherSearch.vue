<template>
  <div>
    <input
      v-model="city"
      placeholder="Enter city name"
    />
    <button @click="searchWeather">Search</button>
    <button @click="$emit('refresh')">Refresh</button>
  </div>
</template>

<script setup>
import { ref } from "vue";

const city = ref("");
const emit = defineEmits(["search", "refresh"]);

const searchWeather = () => {
  emit("search", city.value);
};
</script>
