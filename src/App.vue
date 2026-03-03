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

const loadWeather = async () => {
  try {
    loading.value = true;
    error.value = false;

    const current = await getCurrentWeather();
    const forecastData = await getForecast();

    // ✅ Proper mapping
    currentWeather.value = {
      city: current.location.name,
      country: current.location.country,
      temperature: current.current.temp_c,
      condition: current.current.condition.text,
      humidity: current.current.humidity,
      windSpeed: current.current.wind_kph,
      lastUpdated: current.current.last_updated,
    };

    forecast.value = forecastData.forecast.forecastday.map((day) => ({
      date: day.date,
      minTemp: day.day.mintemp_c,
      maxTemp: day.day.maxtemp_c,
      condition: day.day.condition.text,
    }));
  } catch (err) {
    error.value = true;
  } finally {
    loading.value = false;
  }
};

</script>
