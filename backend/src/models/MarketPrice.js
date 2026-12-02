import mongoose from 'mongoose';

const marketPriceSchema = new mongoose.Schema({
  cropId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Crop',
    required: true
  },
  district: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  pricePerKg: {
    type: Number,
    required: true,
    min: 0,
    validate: Number.isFinite
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  }
}, { timestamps: true });

export default mongoose.model('MarketPrice', marketPriceSchema);
