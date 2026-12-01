import mongoose from 'mongoose';

const listingSchema = new mongoose.Schema(
  {
    farmerName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100
    },
    crop: {
      type: String,
      required: true,
      trim: true
    },
    district: {
      type: String,
      required: true,
      trim: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 0.01
    },
    unit: {
      type: String,
      required: true,
      trim: true
    },
    pricePerKg: {
      type: Number,
      required: true,
      min: 0
    },
    harvestDate: {
      type: Date,
      required: true
    },
    status: {
      type: String,
      enum: ['Available', 'Sold'],
      default: 'Available'
    }
  },
  { timestamps: true }
);

listingSchema.index({ crop: 1 });
listingSchema.index({ district: 1 });

export default mongoose.models.Listing || mongoose.model('Listing', listingSchema);
