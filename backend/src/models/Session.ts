import { Schema, model } from 'mongoose';
const schema = new Schema({
  sid: { type: String, required: true, unique: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  expiresAt: { type: Date, required: true, expires: 0 }
});
export const Session = model('Session', schema);
