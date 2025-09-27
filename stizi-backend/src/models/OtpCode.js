import mongoose from 'mongoose';

const otpCodeSchema = new mongoose.Schema(
  {
    // store normalized digits-only phone number
    phoneNumber: { type: String, required: true, index: true },
    code: { type: String, required: true },
    purpose: { type: String, enum: ['signup', 'signin'], required: true },
    expiresAt: { type: Date, required: true },
    consumedAt: { type: Date },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

otpCodeSchema.index({ phoneNumber: 1, purpose: 1, createdAt: -1 });

const OtpCode = mongoose.model('OtpCode', otpCodeSchema);

export default OtpCode;


