import mongoose from 'mongoose';

const marketPriceSchema = new mongoose.Schema({
  cropId: { type: mongoose.Schema.Types.ObjectId, ref: 'Crop', required: true },
  district: { type: String, required: true, trim: true },
  marketCenter: { type: String, required: true, trim: true },
  pricePerKg: { type: Number, required: true, min: 0.01 },
  recordedDate: { type: Date, required: true, default: Date.now }
}, { timestamps: true });

marketPriceSchema.index({ cropId: 1, district: 1, recordedDate: -1 });

export default mongoose.model('MarketPrice', marketPriceSchema);
