import Crop from '../models/crop.model.js';
import { asyncHandler } from '../middleware/async-handler.js';

export const getCrops = asyncHandler(async (req, res) => {
  const crops = await Crop.find().sort({ name: 1 });
  res.status(200).json({ success: true, data: crops });
});

export const createCrop = asyncHandler(async (req, res) => {
  const crop = await Crop.create(req.body);
  res.status(201).json({ success: true, data: crop });
});
