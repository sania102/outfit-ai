import mongoose, { Schema, Document } from 'mongoose';

export interface IActivity extends Document {
  userId: string;
  type: 'upload' | 'generate' | 'profile_update' | 'outfit_saved';
  description: string;
  createdAt: Date;
}

const ActivitySchema = new Schema<IActivity>(
  {
    userId: { type: String, required: true },
    type: { type: String, enum: ['upload', 'generate', 'profile_update', 'outfit_saved'] },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.models.Activity ||
  mongoose.model<IActivity>('Activity', ActivitySchema);
