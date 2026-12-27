function weatherError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

async function fetchJson(address, params) {
  try {
    const url = new URL(address);
    url.search = new URLSearchParams(params);
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) {
      throw new Error('Open-Meteo returned HTTP ' + response.status);
    }
    return await response.json();
  } catch (error) {
    console.error('Open-Meteo error:', error.message);
    throw weatherError(502, 'Weather is unavailable. Please try again later.');
  }
}

export async function getWeather(query) {
  if (typeof query !== 'string' || !query.trim()) {
    throw weatherError(400, 'Enter a city name');
  }

  const locations = await fetchJson(process.env.WEATHER_GEOCODING_URL, {
    name: query.trim(),
    count: '1',
    language: 'en'
  });
  const city = locations?.results?.[0];
  if (!city) {
    throw weatherError(404, 'City not found');
  }

  const forecast = await fetchJson(process.env.WEATHER_FORECAST_URL, {
    latitude: city.latitude,
    longitude: city.longitude,
    current: 'temperature_2m,wind_speed_10m,precipitation'
  });
  const current = forecast?.current;
  if (!current || !Number.isFinite(current.temperature_2m) ||
      !Number.isFinite(current.wind_speed_10m) || !Number.isFinite(current.precipitation)) {
    throw weatherError(502, 'Weather is unavailable. Please try again later.');
  }

  return {
    city: city.name,
    temperatureC: current.temperature_2m,
    windKmh: current.wind_speed_10m,
    precipitationMm: current.precipitation
  };
}
