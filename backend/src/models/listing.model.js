import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema({
  farmerName: { type: String, required: true, trim: true },
  contactPhone: {
    type: String,
    required: true,
    trim: true,
    match: [/^(?:\+94|0)7\d{8}$/, 'Enter a valid Sri Lankan mobile phone number']
  },
  cropId: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop', required: true },
  quantityKg: { type: Number, required: true, min: 0.01 },
  askingPricePerKg: { type: Number, required: true, min: 0.01 },
  district: { type: String, required: true, trim: true },
  status: { type: String, enum: ['Available', 'Sold'], default: 'Available' }
}, { timestamps: true });

listingSchema.index({ status: 1, district: 1, cropId: 1 });

export default mongoose.model('Listing', listingSchema);
