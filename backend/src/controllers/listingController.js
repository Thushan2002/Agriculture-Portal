// Member 06 – Harvest Listings Create / Update / Delete
// Handles: POST /api/v1/listings, PUT /api/v1/listings/:id, DELETE /api/v1/listings/:id
// The Listing model (models/Listing.js) and the router (routes/listingRoutes.js) are owned by Member 05.

import mongoose from 'mongoose';
import Listing from '../models/Listing.js';

const LISTING_STATUSES = ['Available', 'Sold'];
const SRI_LANKAN_PHONE = /^0\d{9}$/; // 10 digits, e.g. 0771234567

// Fields a client is allowed to send. Anything else in the body is ignored.
const CREATE_FIELDS = ['farmerName', 'contactPhone', 'cropId', 'quantityKg', 'askingPricePerKg', 'district', 'status'];
const UPDATE_FIELDS = ['farmerName', 'contactPhone', 'quantityKg', 'askingPricePerKg', 'district', 'status'];

// Copy only the allowed fields from the request body.
function pickFields(body, allowedFields) {
  const result = {};
  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      result[field] = body[field];
    }
  }
  return result;
}

function isPositiveNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim() !== '';
}

// Checks whichever fields are present and returns a list of error messages.
function validateListingFields(data) {
  const errors = [];

  if ('farmerName' in data && !isNonEmptyString(data.farmerName)) {
    errors.push('farmerName must be a non-empty string');
  }
  if ('district' in data && !isNonEmptyString(data.district)) {
    errors.push('district must be a non-empty string');
  }
  if ('contactPhone' in data && !SRI_LANKAN_PHONE.test(String(data.contactPhone))) {
    errors.push('contactPhone must be a valid 10-digit Sri Lankan number (e.g. 0771234567)');
  }
  if ('cropId' in data && !mongoose.isValidObjectId(data.cropId)) {
    errors.push('cropId must be a valid ObjectId');
  }
  if ('quantityKg' in data && !isPositiveNumber(data.quantityKg)) {
    errors.push('quantityKg must be a number greater than 0');
  }
  if ('askingPricePerKg' in data && !isPositiveNumber(data.askingPricePerKg)) {
    errors.push('askingPricePerKg must be a number greater than 0');
  }
  if ('status' in data && !LISTING_STATUSES.includes(data.status)) {
    errors.push(`status must be one of: ${LISTING_STATUSES.join(', ')}`);
  }

  return errors;
}

// Turns Mongoose validation/cast errors into 400 responses; anything else goes to the error middleware (500).
function handleError(error, res, next) {
  if (error instanceof mongoose.Error.ValidationError || error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ success: false, error: error.message });
  }
  return next(error);
}

// POST /api/v1/listings – create a new harvest listing
export async function createListing(req, res, next) {
  try {
    const data = pickFields(req.body || {}, CREATE_FIELDS);

    const requiredFields = ['farmerName', 'contactPhone', 'cropId', 'quantityKg', 'askingPricePerKg', 'district'];
    const missing = requiredFields.filter((field) => data[field] === undefined);
    if (missing.length > 0) {
      return res.status(400).json({ success: false, error: `Missing required fields: ${missing.join(', ')}` });
    }

    const errors = validateListingFields(data);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, error: errors.join('; ') });
    }

    const listing = await Listing.create(data);
    return res.status(201).json({ success: true, data: listing });
  } catch (error) {
    return handleError(error, res, next);
  }
}

// PUT /api/v1/listings/:id – update quantity/price/details or mark as Sold
export async function updateListing(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, error: 'Invalid listing id' });
    }

    const updates = pickFields(req.body || {}, UPDATE_FIELDS);
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        error: `Provide at least one field to update: ${UPDATE_FIELDS.join(', ')}`
      });
    }

    const errors = validateListingFields(updates);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, error: errors.join('; ') });
    }

    const listing = await Listing.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!listing) {
      return res.status(404).json({ success: false, error: 'Listing not found' });
    }

    return res.status(200).json({ success: true, data: listing });
  } catch (error) {
    return handleError(error, res, next);
  }
}

// DELETE /api/v1/listings/:id – remove a cancelled or expired listing
export async function deleteListing(req, res, next) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, error: 'Invalid listing id' });
    }

    const listing = await Listing.findByIdAndDelete(id);
    if (!listing) {
      return res.status(404).json({ success: false, error: 'Listing not found' });
    }

    return res.status(200).json({ success: true, data: listing });
  } catch (error) {
    return handleError(error, res, next);
  }
}
