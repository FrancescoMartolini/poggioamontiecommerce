import mongoose from 'mongoose';
import { products as sample } from '@/data/products.mjs';

const uri = process.env.MONGODB_URI;
const cache = global._mongo || (global._mongo = { p: null });
const connect = () => (cache.p ||= mongoose.connect(uri));
const Product = () => mongoose.models.Product || mongoose.model('Product', new mongoose.Schema({
  slug: { type: String, unique: true, index: true }, name: String, sub: String, category: String, desc: String, descIt: String, image: String, isNew: { type: Boolean, default: false }, rating: { type: Number, default: 0 }, reviews: { type: Number, default: 0 },
  variants: [{ label: String, price: Number, stock: { type: Number, default: 100 } }],
}, { timestamps: true }));
const plain = (x) => JSON.parse(JSON.stringify(x));

export async function getProducts(category) {
  if (!uri) return category ? sample.filter((p) => p.category === category) : sample;
  await connect();
  return plain(await Product().find(category ? { category } : {}).sort({ _id: 1 }).lean());
}
export async function getProduct(slug) {
  if (!uri) return sample.find((p) => p.slug === slug) || null;
  await connect();
  return plain(await Product().findOne({ slug }).lean());
}

export const dbConfigured = () => !!uri;
export async function updateProduct(slug, set) {
  await connect();
  await Product().updateOne({ slug }, { $set: set });
}
