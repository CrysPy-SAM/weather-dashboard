<template>
  <h1>Weather Dashboard</h1>

  <WeatherSearch
    @search="loadWeather"
    @refresh="loadWeather"
  />

  <CurrentWeather
    :weather="currentWeather"
    :loading="loading"
    :error="error"
  />

  <Forecast
    v-if="forecast.length"
    :forecast="forecast"
  />
</template>

<script setup>
import { ref } from "vue";
import WeatherSearch from "./components/WeatherSearch.vue";
import CurrentWeather from "./components/CurrentWeather.vue";
import Forecast from "./components/Forecast.vue";
import { getCurrentWeather, getForecast } from "./api/weatherApi";

// States
const loading = ref(false);
const error = ref(false);
const currentWeather = ref(null);
const forecast = ref([]);

// Load weather data
const loadWeather = async () => {
  try {
    loading.value = true;
    error.value = false;

    currentWeather.value = await getCurrentWeather();
    forecast.value = await getForecast();
  } catch (err) {
    error.value = true;
  } finally {
    loading.value = false;
  }
};
</script>
