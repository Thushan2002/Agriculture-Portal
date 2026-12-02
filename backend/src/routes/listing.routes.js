import { Router } from 'express';
import { createListing, deleteListing, getListings, updateListing } from '../controllers/listing.controller.js';
import { validateObjectBody } from '../middleware/validate-object-body.js';

const router = Router();
router.get('/', getListings);
router.post('/', validateObjectBody, createListing);
router.put('/:id', validateObjectBody, updateListing);
router.delete('/:id', deleteListing);
export default router;
