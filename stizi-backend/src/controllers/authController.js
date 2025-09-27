import User from '../models/User.js';
import OtpCode from '../models/OtpCode.js';
import { generateOtpCode, getExpiryDate } from '../utils/otp.js';

// Normalize to digits-only to avoid '+' or formatting issues between requests
const normalizePhone = (phone) => String(phone || '').replace(/\D/g, '');

export const requestSignupOtp = async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    if (!phoneNumber) return res.status(400).json({ error: 'phoneNumber is required' });
    const phone = normalizePhone(phoneNumber);

    let user = await User.findOne({ phoneNumber: phone });
    if (!user) {
      user = await User.create({ phoneNumber: phone });
    }

    const code = generateOtpCode(6);
    const expiresAt = getExpiryDate(300);
    await OtpCode.create({ phoneNumber: phone, code, purpose: 'signup', expiresAt });

    // In real world, send SMS here. For now, return masked info.
    return res.json({ success: true, phoneNumber: phone, expiresAt, hint: code });
  } catch (err) {
    // Log the error for debugging
    console.error('requestSignupOtp error:', err);
    const message = process.env.NODE_ENV === 'development' ? err.message : 'Internal server error';
    return res.status(500).json({ error: message });
  }
};

export const verifySignupOtp = async (req, res) => {
  try {
    const { phoneNumber, code } = req.query;
    if (!phoneNumber || !code) return res.status(400).json({ error: 'phoneNumber and code are required' });
    const phone = normalizePhone(phoneNumber);

    const otp = await OtpCode.findOne({ phoneNumber: phone, purpose: 'signup' }).sort({ createdAt: -1 });
    if (!otp) return res.status(400).json({ error: 'OTP not found' });
    if (otp.consumedAt) return res.status(400).json({ error: 'OTP already used' });
    if (otp.expiresAt < new Date()) return res.status(400).json({ error: 'OTP expired' });
    if (otp.code !== code) return res.status(400).json({ error: 'Invalid code' });

    await User.updateOne({ phoneNumber: phone }, { $set: { isPhoneVerified: true } });
    otp.consumedAt = new Date();
    await otp.save();

    return res.json({ success: true });
  } catch (err) {
    console.error('verifySignupOtp error:', err);
    const message = process.env.NODE_ENV === 'development' ? err.message : 'Internal server error';
    return res.status(500).json({ error: message });
  }
};

export const requestSigninOtp = async (req, res) => {
  try {
    const { phoneNumber } = req.body;
    if (!phoneNumber) return res.status(400).json({ error: 'phoneNumber is required' });
    const phone = normalizePhone(phoneNumber);

    const user = await User.findOne({ phoneNumber: phone });
    if (!user) return res.status(404).json({ error: 'Account not found' });

    const code = generateOtpCode(6);
    const expiresAt = getExpiryDate(300);
    await OtpCode.create({ phoneNumber: phone, code, purpose: 'signin', expiresAt });

    return res.json({ success: true, phoneNumber: phone, expiresAt, hint: code });
  } catch (err) {
    console.error('requestSigninOtp error:', err);
    const message = process.env.NODE_ENV === 'development' ? err.message : 'Internal server error';
    return res.status(500).json({ error: message });
  }
};

export const verifySigninOtp = async (req, res) => {
  try {
    const { phoneNumber, code } = req.query;
    if (!phoneNumber || !code) return res.status(400).json({ error: 'phoneNumber and code are required' });
    const phone = normalizePhone(phoneNumber);

    const otp = await OtpCode.findOne({ phoneNumber: phone, purpose: 'signin' }).sort({ createdAt: -1 });
    if (!otp) return res.status(400).json({ error: 'OTP not found' });
    if (otp.consumedAt) return res.status(400).json({ error: 'OTP already used' });
    if (otp.expiresAt < new Date()) return res.status(400).json({ error: 'OTP expired' });
    if (otp.code !== code) return res.status(400).json({ error: 'Invalid code' });

    otp.consumedAt = new Date();
    await otp.save();

    return res.json({ success: true });
  } catch (err) {
    console.error('verifySigninOtp error:', err);
    const message = process.env.NODE_ENV === 'development' ? err.message : 'Internal server error';
    return res.status(500).json({ error: message });
  }
};


