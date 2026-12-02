import { Router } from 'express';
import { getAdvisory } from '../controllers/advisory.controller.js';

const router = Router();
router.get('/:district/:cropId', getAdvisory);
export default router;
