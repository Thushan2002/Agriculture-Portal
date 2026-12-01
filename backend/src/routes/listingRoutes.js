import { Router } from 'express';
import Listing from '../models/Listing.js';

const router = Router();

router.get('/', async (req, res, next) => {
  const filters = {};

  for (const field of ['crop', 'district']) {
    const value = req.query[field];

    if (value === undefined) {
      continue;
    }

    if (typeof value !== 'string' || value.trim() === '') {
      return res.status(400).json({
        success: false,
        error: `${field} must be a non-empty string`
      });
    }

    filters[field] = value.trim();
  }

  try {
    const listings = await Listing.find(filters).sort({ createdAt: -1 }).lean();
    return res.status(200).json({ success: true, data: listings });
  } catch (error) {
    return next(error);
  }
});

export default router;
