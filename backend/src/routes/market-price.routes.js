import { Router } from 'express';
import { createMarketPrice, getMarketPrices } from '../controllers/market-price.controller.js';
import { validateObjectBody } from '../middleware/validate-object-body.js';

const router = Router();
router.get('/', getMarketPrices);
router.post('/', validateObjectBody, createMarketPrice);
export default router;
