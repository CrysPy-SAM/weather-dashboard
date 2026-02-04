<template>
  <div>
    <h3>5 Day Forecast</h3>

    <ul>
      <li v-for="day in forecast" :key="day.date">
        {{ day.date }} |
        {{ day.minTemp }}°C / {{ day.maxTemp }}°C |
        {{ day.condition }}
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  forecast: Array,
});
</script>
