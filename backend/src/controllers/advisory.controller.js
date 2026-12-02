import mongoose from 'mongoose';
import Crop from '../models/crop.model.js';
import MarketPrice from '../models/market-price.model.js';
import { asyncHandler } from '../middleware/async-handler.js';
import { getWeatherForecast, resolveDistrict } from '../services/weather.service.js';

export const getAdvisory = asyncHandler(async (req, res) => {
  const { district, cropId } = req.params;
  if (!mongoose.isValidObjectId(cropId)) {
    return res.status(400).json({ success: false, error: 'Invalid crop id' });
  }

  const crop = await Crop.findById(cropId);
  if (!crop) {
    return res.status(404).json({ success: false, error: 'Crop not found' });
  }

  const location = resolveDistrict(district);
  if (!location) {
    return res.status(400).json({ success: false, error: 'Unsupported district for weather forecasts' });
  }

  const latestPrice = await MarketPrice.findOne({ cropId: crop.id })
    .sort({ recordedDate: -1, createdAt: -1 })
    .populate('cropId', 'name');

  const responseData = {
    district: location.name,
    crop: {
      id: crop.id,
      name: crop.name,
      maxSafeRainfallMm: crop.maxSafeRainfallMm,
      idealTempRange: crop.idealTempRange,
      wholesalePriceLKR: latestPrice?.pricePerKg ?? null,
      marketCenter: latestPrice?.marketCenter ?? null
    }
  };

  try {
    const externalWeather = await getWeatherForecast(location.name);
    const highRainfall = externalWeather.precipitationMm > crop.maxSafeRainfallMm;
    const advisory = highRainfall
      ? `High rainfall alert (${externalWeather.precipitationMm.toFixed(1)} mm expected). Harvest early and store in ventilated crates to avoid spoilage.`
      : `Forecast rainfall is within the ${crop.name} threshold. Continue monitoring conditions and harvest when ready.`;
    return res.status(200).json({
      success: true,
      data: { ...responseData, externalWeather, advisory }
    });
  } catch (error) {
    if (error.status === 400) throw error;
    console.warn(`Weather forecast unavailable for ${location.name}: ${error.message}`);
    return res.status(200).json({
      success: true,
      data: {
        ...responseData,
        weatherStatus: 'External forecast temporarily unavailable',
        advisory: 'Weather data is temporarily unavailable. Check local forecasts before harvesting.'
      }
    });
  }
});
