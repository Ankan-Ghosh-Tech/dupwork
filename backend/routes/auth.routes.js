import express from "express";
import * as authController from "../controllers/auth.controller.js";
import { OAuth2Client } from "google-auth-library";
import "dotenv/config";

const router = express.Router();


router.post("/signup", authController.signUp);
router.post("/verify-otp", authController.otpVerification);
router.post("/login/form-data", authController.loginAccount);
router.post("/auth/google", authController.googleAuth);
router.post("/resend-otp", authController.resendOtp);
router.post( "/linkedin", authController.linkedInAuth );


export default router;
