import { Schema, model } from 'mongoose';
const schema = new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin', 'cliente'], default: 'cliente' }
}, { timestamps: true });
export const User = model('User', schema);
