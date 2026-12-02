import { Router } from 'express';
import MarketPrice from '../models/MarketPrice.js';

const router = Router();

router.get('/', async (req, res, next) => {
  const { district } = req.query;
  if (district !== undefined && (typeof district !== 'string' || !district.trim())) {
    return res.status(400).json({ success: false, error: 'district must be a non-empty string' });
  }

  const filter = district === undefined ? {} : { district: district.trim() };

  try {
    const prices = await MarketPrice.find(filter).sort({ date: -1, _id: -1 }).lean();
    return res.status(200).json({ success: true, data: prices });
  } catch (error) {
    return next(error);
  }
});

export default router;
