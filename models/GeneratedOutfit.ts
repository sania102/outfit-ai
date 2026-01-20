import mongoose, { Schema, Document } from 'mongoose';

export interface IGeneratedOutfit extends Document {
  clerkId: string;
  prompt: string;
  response: string; // JSON string of outfit
  createdAt: Date;
}

const GeneratedOutfitSchema = new Schema<IGeneratedOutfit>(
  {
    clerkId: {
      type: String,
      required: true,
    },
    prompt: {
      type: String,
      required: true,
    },
    response: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// ✅ IMPORTANT: prevent old cached schema
export default mongoose.models.GeneratedOutfit ||
  mongoose.model<IGeneratedOutfit>('GeneratedOutfit', GeneratedOutfitSchema);
