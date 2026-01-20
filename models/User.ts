import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  clerkId: string;
  email: string;
  firstName: string;
  lastName: string;

  gender: string;
  height: string;
  weight: string;
  bodyType: string;
  skinTone: string;
  stylePreference: string;
  colorPreference: string;

  profileSetupComplete: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    clerkId: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    firstName: { type: String },
    lastName: { type: String },

    gender: { type: String, default: '' },
    height: { type: String, default: '' },
    weight: { type: String, default: '' },
    bodyType: { type: String, default: '' },
    skinTone: { type: String, default: '' },
    stylePreference: { type: String, default: '' },
    colorPreference: { type: String, default: '' },

    profileSetupComplete: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
