import Listing from '../models/listing.model.js';
import { asyncHandler } from '../middleware/async-handler.js';

export const getListings = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  else filter.status = 'Available';
  if (req.query.district) filter.district = new RegExp(`^${escapeRegex(req.query.district)}$`, 'i');
  if (req.query.cropId) filter.cropId = req.query.cropId;

  const listings = await Listing.find(filter)
    .populate('cropId', 'name category')
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, data: listings });
});

export const createListing = asyncHandler(async (req, res) => {
  const listing = await Listing.create(req.body);
  await listing.populate('cropId', 'name category');
  res.status(201).json({ success: true, data: listing });
});

export const updateListing = asyncHandler(async (req, res) => {
  const allowedFields = new Set(['quantityKg', 'status']);
  const updateFields = Object.keys(req.body);
  if (!updateFields.length || updateFields.some((field) => !allowedFields.has(field))) {
    return res.status(400).json({
      success: false,
      error: 'Only quantityKg and status can be updated'
    });
  }

  const listing = await Listing.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  }).populate('cropId', 'name category');

  if (!listing) {
    return res.status(404).json({ success: false, error: 'Harvest listing not found' });
  }
  return res.status(200).json({ success: true, data: listing });
});

export const deleteListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findByIdAndDelete(req.params.id);
  if (!listing) {
    return res.status(404).json({ success: false, error: 'Harvest listing not found' });
  }
  res.status(200).json({ success: true, data: { id: listing.id } });
});

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
