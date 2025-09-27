import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    // store normalized digits-only phone number
    phoneNumber: { type: String, required: true, unique: true, index: true },
    isPhoneVerified: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

const User = mongoose.model('User', userSchema);

export default User;


