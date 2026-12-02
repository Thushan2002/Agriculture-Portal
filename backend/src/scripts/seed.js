import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/database.js';
import Crop from '../models/crop.model.js';
import Listing from '../models/listing.model.js';
import MarketPrice from '../models/market-price.model.js';

const cropSeed = [
  { name: 'Carrot', category: 'Vegetable', maxSafeRainfallMm: 35, idealTempRange: '15-22 C' },
  { name: 'Cabbage', category: 'Vegetable', maxSafeRainfallMm: 45, idealTempRange: '15-20 C' },
  { name: 'Tomato', category: 'Vegetable', maxSafeRainfallMm: 30, idealTempRange: '20-27 C' },
  { name: 'Potato', category: 'Root crop', maxSafeRainfallMm: 40, idealTempRange: '15-20 C' },
  { name: 'Beans', category: 'Vegetable', maxSafeRainfallMm: 35, idealTempRange: '18-26 C' },
  { name: 'Red onion', category: 'Vegetable', maxSafeRainfallMm: 25, idealTempRange: '20-30 C' },
  { name: 'Pumpkin', category: 'Vegetable', maxSafeRainfallMm: 50, idealTempRange: '20-30 C' },
  { name: 'Banana', category: 'Fruit', maxSafeRainfallMm: 60, idealTempRange: '22-30 C' }
];

try {
  await connectDatabase();
  const crops = new Map();
  for (const cropData of cropSeed) {
    const crop = await Crop.findOneAndUpdate(
      { name: cropData.name },
      { $set: cropData },
      { upsert: true, new: true, runValidators: true }
    );
    crops.set(crop.name, crop);
  }

  if ((await MarketPrice.countDocuments()) === 0) {
    const prices = [
      ['Carrot', 'Nuwara Eliya', 'Keppetipola', 320],
      ['Cabbage', 'Nuwara Eliya', 'Keppetipola', 240],
      ['Tomato', 'Dambulla', 'Dambulla Dedicated Economic Centre', 280],
      ['Potato', 'Badulla', 'Keppetipola', 310],
      ['Beans', 'Nuwara Eliya', 'Keppetipola', 450],
      ['Red onion', 'Dambulla', 'Dambulla Dedicated Economic Centre', 390],
      ['Pumpkin', 'Matale', 'Dambulla Dedicated Economic Centre', 160],
      ['Banana', 'Kurunegala', 'Dambulla Dedicated Economic Centre', 190]
    ];
    await MarketPrice.insertMany(prices.map(([name, district, marketCenter, pricePerKg]) => ({
      cropId: crops.get(name)._id, district, marketCenter, pricePerKg
    })));
  }

  if ((await Listing.countDocuments()) === 0) {
    await Listing.insertMany([
      {
        farmerName: 'Nimal Perera', contactPhone: '0712345678', cropId: crops.get('Carrot')._id,
        quantityKg: 250, askingPricePerKg: 300, district: 'Nuwara Eliya'
      },
      {
        farmerName: 'Kumari Fernando', contactPhone: '0771234567', cropId: crops.get('Tomato')._id,
        quantityKg: 180, askingPricePerKg: 265, district: 'Dambulla'
      },
      {
        farmerName: 'Sunil Bandara', contactPhone: '0759876543', cropId: crops.get('Beans')._id,
        quantityKg: 90, askingPricePerKg: 420, district: 'Badulla'
      }
    ]);
  }

  console.log('Seed data is ready.');
} catch (error) {
  console.error('Failed to seed database:', error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
