import axios from "axios";

// Given APIs (GET only)
const CURRENT_WEATHER_API =
  "https://api.jsonbin.io/v3/b/6981949143b1c97be9616e06";

const FORECAST_API =
  "https://api.jsonbin.io/v3/b/698194e3d0ea881f409cdb34";

const ERROR_API =
  "https://api.jsonbin.io/v3/b/69819517ae596e708f0d49ff";

// Current Weather
export const getCurrentWeather = async () => {
  const res = await axios.get(CURRENT_WEATHER_API);
  return res.data.record;
};

// 5 Day Forecast
export const getForecast = async () => {
  const res = await axios.get(FORECAST_API);
  return res.data.record;
};

// Error handling test
export const getErrorResponse = async () => {
  return axios.get(ERROR_API);
};
