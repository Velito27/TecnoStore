import { Schema, model } from 'mongoose';
const schema = new Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0.01 },
  active: { type: Boolean, default: true }
}, { timestamps: true });
export const Product = model('Product', schema);
