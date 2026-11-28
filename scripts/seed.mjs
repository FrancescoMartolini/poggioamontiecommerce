import mongoose from 'mongoose';
import { products } from '../data/products.mjs';
await mongoose.connect(process.env.MONGODB_URI);
await mongoose.connection.collection('products').bulkWrite(products.map((p) => ({ updateOne: { filter: { slug: p.slug }, update: { $set: p }, upsert: true } })));
console.log(`Seeded ${products.length} products`);
await mongoose.disconnect();
