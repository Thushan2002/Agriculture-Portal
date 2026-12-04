const DISTRICTS = {
  ampara: { name: 'Ampara', latitude: 7.2912, longitude: 81.6724 },
  anuradhapura: { name: 'Anuradhapura', latitude: 8.3114, longitude: 80.4037 },
  badulla: { name: 'Badulla', latitude: 6.9934, longitude: 81.055 },
  batticaloa: { name: 'Batticaloa', latitude: 7.7102, longitude: 81.6924 },
  colombo: { name: 'Colombo', latitude: 6.9271, longitude: 79.8612 },
  dambulla: { name: 'Dambulla', latitude: 7.8567, longitude: 80.6492 },
  galle: { name: 'Galle', latitude: 6.0535, longitude: 80.221 },
  hambantota: { name: 'Hambantota', latitude: 6.1429, longitude: 81.1212 },
  jaffna: { name: 'Jaffna', latitude: 9.6615, longitude: 80.0255 },
  kalutara: { name: 'Kalutara', latitude: 6.5854, longitude: 79.9607 },
  kandy: { name: 'Kandy', latitude: 7.2906, longitude: 80.6337 },
  keppetipola: { name: 'Keppetipola', latitude: 6.9013, longitude: 80.8854 },
  kurunegala: { name: 'Kurunegala', latitude: 7.4863, longitude: 80.3623 },
  matale: { name: 'Matale', latitude: 7.4675, longitude: 80.6234 },
  matara: { name: 'Matara', latitude: 5.9549, longitude: 80.555 },
  nuwaraeliya: { name: 'Nuwara Eliya', latitude: 6.9497, longitude: 80.7891 },
  peliyagoda: { name: 'Peliyagoda', latitude: 6.9685, longitude: 79.8836 },
  polonnaruwa: { name: 'Polonnaruwa', latitude: 7.9403, longitude: 81.0188 },
  ratnapura: { name: 'Ratnapura', latitude: 6.7056, longitude: 80.3847 },
  trincomalee: { name: 'Trincomalee', latitude: 8.5874, longitude: 81.2152 }
};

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
