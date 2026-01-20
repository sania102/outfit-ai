import mongoose, { Schema, Document } from 'mongoose';

export interface IWardrobe extends Document {
  clerkId: string;
  imageUrl: string;
  cloudinaryId: string;
  category: string;
  color?: string;
  createdAt: Date;
}

const WardrobeSchema = new Schema<IWardrobe>(
  {
    clerkId: { type: String, required: true },   // 🔥 FIXED: use clerkId
    imageUrl: { type: String, required: true },
    cloudinaryId: { type: String, required: true },
    category: { type: String, required: true },
    color: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Wardrobe ||
  mongoose.model<IWardrobe>('Wardrobe', WardrobeSchema);
