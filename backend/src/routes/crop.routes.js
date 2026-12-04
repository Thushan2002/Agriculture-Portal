import { Router } from 'express';
import { createCrop, getCrops } from '../controllers/crop.controller.js';
import { validateObjectBody } from '../middleware/validate-object-body.js';

const router = Router();
router.get('/', getCrops);
router.post('/', validateObjectBody, createCrop);
export default router;
