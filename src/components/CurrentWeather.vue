<template>
  <div v-if="loading">Loading...</div>
  <div v-else-if="error">Error loading weather data</div>

  <div v-else-if="weather">
    <h2>{{ weather.city }}, {{ weather.country }}</h2>
    <p>Temperature: {{ weather.temperature }}°C</p>
    <p>Condition: {{ weather.condition }}</p>
    <p>Humidity: {{ weather.humidity }}%</p>
    <p>Wind Speed: {{ weather.windSpeed }} km/h</p>
    <p>Last Updated: {{ weather.lastUpdated }}</p>
  </div>
</template>

<script setup>
defineProps({
  weather: Object,
  loading: Boolean,
  error: Boolean,
});
</script>
