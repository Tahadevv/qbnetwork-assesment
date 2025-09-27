import { Router } from 'express';
import { requestSignupOtp, verifySignupOtp, requestSigninOtp, verifySigninOtp } from '../controllers/authController.js';

const router = Router();

// Signup flow
router.post('/signup/phone', requestSignupOtp);
router.get('/signup/otp', verifySignupOtp);

// Signin flow
router.post('/signin/phone', requestSigninOtp);
router.get('/signin/otp', verifySigninOtp);

export default router;


