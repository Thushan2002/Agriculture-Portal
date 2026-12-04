import MarketPrice from '../models/market-price.model.js';
import { asyncHandler } from '../middleware/async-handler.js';

export const getMarketPrices = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.district) filter.district = new RegExp(`^${escapeRegex(req.query.district)}$`, 'i');
  if (req.query.cropId) filter.cropId = req.query.cropId;

  const prices = await MarketPrice.find(filter)
    .populate('cropId', 'name category')
    .sort({ recordedDate: -1, createdAt: -1 });
  res.status(200).json({ success: true, data: prices });
});

export const createMarketPrice = asyncHandler(async (req, res) => {
  const price = await MarketPrice.create(req.body);
  await price.populate('cropId', 'name category');
  res.status(201).json({ success: true, data: price });
});

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
