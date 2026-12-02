export function resolveDistrict(district) {
  const key = district.toLowerCase().replace(/[\s-]+/g, '');
  return DISTRICTS[key];
}

export async function getWeatherForecast(district) {
  const location = resolveDistrict(district);
  if (!location) {
    const error = new Error('Weather forecasts are not configured for this district');
    error.status = 400;
    throw error;
  }

  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    daily: 'temperature_2m_max,precipitation_sum',
    forecast_days: '3',
    timezone: 'Asia/Colombo'
  });

  const response = await fetch(url, { signal: AbortSignal.timeout(4000) });
  if (!response.ok) {
    throw new Error(`Open-Meteo returned HTTP ${response.status}`);
  }
  const forecast = await response.json();
  const temperatures = forecast.daily?.temperature_2m_max ?? [];
  const precipitation = forecast.daily?.precipitation_sum ?? [];
  if (!temperatures.length || !precipitation.length) {
    throw new Error('Open-Meteo returned an incomplete forecast');
  }

  return {
    provider: 'Open-Meteo Public REST API',
    maxTempCelsius: Math.max(...temperatures),
    precipitationMm: precipitation.reduce((total, amount) => total + amount, 0),
    forecastDays: forecast.daily.time.length
  };
}
