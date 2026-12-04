import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, unique: true },
    category: { type: String, required: true, trim: true },
    maxSafeRainfallMm: { type: Number, required: true, min: 0 },
    idealTempRange: { type: String, required: true, trim: true }
}, { timestamps: true });

export default mongoose.model('Crop', cropSchema);
