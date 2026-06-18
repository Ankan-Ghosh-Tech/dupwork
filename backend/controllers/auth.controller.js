// import node_modules
import bcrypt from "bcrypt";
import db from "../database/connection.js";
import { nanoid } from "nanoid";
import { sendOTPEmail } from "../services/emailService.js";
import generateOTP from "../services/otpServices.js";
import { OAuth2Client } from "google-auth-library";
import "dotenv/config";
import jwt from "jsonwebtoken";
import { generateToken } from "../services/jwtService.js";
import axios from 'axios';


// SIGNUP USING LOCAL Method
export const signUp = async (req, res) => {
  const soultRound = 8;
  const { fullName, email, password } = req.body;

  try {
    const normalizedEmail = email.toLowerCase().trim();

    // Check existing user
    const userExist = await db.query("SELECT * FROM users WHERE email = $1", [
      normalizedEmail,
    ]);

    if (userExist.rows.length > 0) {
      return res.status(409).json({
        success: false,
        message: "User already exists. Try login.",
      });
    }

    // Prevent multiple OTP requests
    const existingOTP = await db.query(
      `SELECT * FROM otp_verifications
       WHERE email = $1`,
      [normalizedEmail],
    );

    if (existingOTP.rows.length > 0) {
      const otpRecord = existingOTP.rows[0];

      // User must wait before requesting another OTP
      if (new Date() < otpRecord.resend_after) {
        const secondsLeft = Math.ceil(
          (new Date(otpRecord.resend_after) - Date.now()) / 1000,
        );

        return res.status(429).json({
          success: false,
          message: `Please wait ${secondsLeft} seconds before requesting another OTP.`,
        });
      }

      // Remove old OTP record
      await db.query(
        `DELETE FROM otp_verifications
         WHERE email = $1`,
        [normalizedEmail],
      );
    }

    const otp = generateOTP();

    const expiresAt_time = new Date(Date.now() + 5 * 60 * 1000);
    const resendAfter_timeGap = new Date(Date.now() + 90 * 1000);

    const hashPassword = await bcrypt.hash(password, soultRound);
    const hashOtp = await bcrypt.hash(otp, soultRound);

    const defaultImage =
      "https://images.all-free-download.com/images/graphiclarge/user_alt_1_sign_icon_silhouette_geometric_rounded_shapes_6923673.jpg";

    await db.query(
      `INSERT INTO otp_verifications (
        email,
        full_name,
        password_hash,
        profile_image_url,
        otp_hash,
        expires_at,
        resend_after
      )
      VALUES (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7
      )`,
      [
        normalizedEmail,
        fullName,
        hashPassword,
        defaultImage,
        hashOtp,
        expiresAt_time,
        resendAfter_timeGap,
      ],
    );

    await sendOTPEmail(normalizedEmail, otp);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully.",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

// OTP Verification

export const otpVerification = async (req, res) => {
  const { email, otp } = req.body;

  try {
    const normalizedEmail = email.toLowerCase().trim();

    // Find OTP record
    const otpResult = await db.query(
      `SELECT * FROM otp_verifications
       WHERE email = $1`,
      [normalizedEmail],
    );

    if (otpResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "OTP record not found",
      });
    }

    const otpData = otpResult.rows[0];

    // Check expiry
    if (new Date() > otpData.expires_at) {
      await db.query(
        `DELETE FROM otp_verifications
         WHERE email = $1`,
        [normalizedEmail],
      );

      return res.status(400).json({
        success: false,
        message: "OTP expired",
      });
    }

    // Verify OTP
    const isValid = await bcrypt.compare(otp.toString(), otpData.otp_hash);

    if (!isValid) {
      const attempts = (otpData.attempts || 0) + 1;

      await db.query(
        `UPDATE otp_verifications
         SET attempts = $1
         WHERE email = $2`,
        [attempts, normalizedEmail],
      );

      if (attempts >= 3) {
        await db.query(
          `DELETE FROM otp_verifications
           WHERE email = $1`,
          [normalizedEmail],
        );

        return res.status(429).json({
          success: false,
          redirectToSignup: true,
          message: "Too many failed attempts. Please signup again.",
        });
      }

      return res.status(400).json({
        success: false,
        message: `Invalid OTP. ${3 - attempts} attempts remaining.`,
      });
    }

    // Check if user already exists
    const existingUser = await db.query(
      `SELECT id FROM users
       WHERE email = $1`,
      [normalizedEmail],
    );

    if (existingUser.rows.length > 0) {
      // Remove OTP since account already exists
      await db.query(
        `DELETE FROM otp_verifications
         WHERE email = $1`,
        [normalizedEmail],
      );

      return res.status(409).json({
        success: false,
        message: "User already exists. Please login.",
      });
    }

    // Create user
    const userID = nanoid(16);

    const userResult = await db.query(
      `INSERT INTO users
      (
        user_id,
        full_name,
        email,
        password_hash,
        profile_image_url,
        is_email_verified
      )
      VALUES
      (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6
      )
      RETURNING
      user_id,
      full_name,
      email,
      profile_image_url,
      created_at,
      is_email_verified`,
      [
        userID,
        otpData.full_name,
        otpData.email,
        otpData.password_hash,
        otpData.profile_image_url,
        true,
      ],
    );

    const user = userResult.rows[0];

    // Generate JWT
    const jwtToken = generateToken({
      user_id: user.user_id,
      email: user.email,
    });

    // Delete OTP record
    await db.query(
      `DELETE FROM otp_verifications
       WHERE email = $1`,
      [normalizedEmail],
    );

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      token: jwtToken,
      user: {
        userID: user.user_id,
        name: user.full_name,
        email: user.email,
        picture: user.profile_image_url,
        verified: user.is_email_verified,
        joinDate: user.created_at,
      },
    });
  } catch (error) {
    console.error("OTP Verification Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Resend OTP
export const resendOtp = async (req, res) => {
  const { email } = req.body;

  // Delete expired OTPs first

  await db.query(`
        DELETE FROM otp_verifications
        WHERE expires_at < NOW()
    `);

  // Find existing record

  const result = await db.query(
    `
        SELECT *
        FROM otp_verifications
        WHERE email = $1
        `,
    [email],
  );

  if (result.rows.length === 0) {
    return res.status(404).json({
      success: false,
      message: "Signup process not found",
    });
  }

  const otpRecord = result.rows[0];

  // Prevent spam

  if (new Date() < otpRecord.resend_after) {
    return res.status(429).json({
      success: false,
      message: "Please wait before requesting another OTP",
    });
  }

  // Generate new OTP

  const newOtp = Math.floor(100000 + Math.random() * 900000).toString();

  const otpHash = await bcrypt.hash(newOtp, 10);

  // Replace old OTP

  await db.query(
    `
        UPDATE otp_verifications
        SET
        otp_hash = $1,
        attempts = 0,
        expires_at = NOW() + INTERVAL '5 minutes',
        resend_after = NOW() + INTERVAL '1 minute'
        WHERE email = $2
        `,
    [otpHash, email],
  );

  // Send new OTP

  await sendOtpEmail(email, newOtp);

  return res.status(200).json({
    success: true,
    message: "New OTP sent successfully",
  });
};

// Google Authentication
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleAuth = async (req, res) => {
  try {
    const { token } = req.body;
    if (!token) {
      return res.status(400).json({
        message: "Google token missing",
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) {
      return res.status(401).json({
        success: false,
        message: "Invalid Google payload",
      });
    }

    // check if user exist
    const existingUser = await db.query(
      `SELECT * FROM users WHERE email = $1`,
      [payload.email],
    );

    // Login user
    if (existingUser.rows.length > 0) {
      const user = existingUser.rows[0];
      const jwtToken = generateToken(user);
      return res.status(200).json({
        success: true,
        token: jwtToken,
        user: {
          userID: user.user_id,
          name: user.full_name,
          email: user.email,
          picture: user.profile_image_url,
          verified: user.is_email_verified,
          joinDate: user.created_at,
        },
      });
    }

    // Store user data in Data base.
    try {
      const userData = await db.query(
        `
        INSERT INTO users (user_id, full_name, email, password_hash, profile_image_url, is_email_verified, auth_provider)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING
        user_id,
        full_name,
        email,
        profile_image_url,
        created_at,
        is_email_verified`,
        [
          payload.sub,
          payload.name,
          payload.email,
          "google.auth.provider.v-true sec",
          payload.picture,
          payload.email_verified,
          "google",
        ],
      );

      const user = userData.rows[0];
      const jwtToken = generateToken(user);

      return res.status(201).json({
        success: true,
        token: jwtToken,
        user: {
          userID: user.user_id,
          name: user.full_name,
          email: user.email,
          picture: user.profile_image_url,
          verified: user.is_email_verified,
          joinDate: user.created_at,
        },
      });
    } catch (error) {
      console.log("store in DB", error.message);
      return res.status(500).json({
        success: false,
        message: "Failed to create user",
      });
    }
  } catch (error) {
    console.error(error.message);

    return res.status(401).json({
      success: false,
      message: "Invalid Google token",
    });
  }
};

// Linkedin account create

export const linkedInAuth = async (req, res) => {
  try {
    const { code } = req.body;

    // STEP 1
    // GET ACCESS TOKEN

    const tokenResponse = await axios.post(
      "https://www.linkedin.com/oauth/v2/accessToken",
      new URLSearchParams({
        grant_type: "authorization_code",

        code,

        client_id: process.env.LINKEDIN_CLIENT_ID,

        client_secret: process.env.LINKEDIN_CLIENT_SECRET,

        redirect_uri: "http://localhost:5173/linkedin/callback",
      }),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      },
    );

    const accessToken = tokenResponse.data.access_token;

    // STEP 2
    // GET USER INFO

    const userResponse = await axios.get(
      "https://api.linkedin.com/v2/userinfo",
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    const linkedInUser = userResponse.data;

    const userId = nanoid(16);

    const fullName = linkedInUser.name;

    const email = linkedInUser.email;

    const profileImage = linkedInUser.picture;

    // STEP 3
    // CHECK USER EXISTS

    const existingUser = await db.query(
      `
                SELECT *
                FROM users
                WHERE email = $1
                `,
      [email],
    );

    let user;

    if (existingUser.rows.length > 0) {
      user = existingUser.rows[0];
    } else {
      const newUser = await db.query(
        `
                    INSERT INTO users
                    (
                        user_id,
                        full_name,
                        email,
                        password_hash,
                        profile_image_url,
                        is_email_verified,
                        auth_provider
                    )
                    VALUES
                    (
                        $1,
                        $2,
                        $3,
                        $4,
                        $5,
                        $6,
                        $7
                    )
                    RETURNING
                    user_id,
                    full_name,
                    email,
                    profile_image_url,
                    created_at,
                    is_email_verified
                    `,
        [userId, fullName, email, null, profileImage, true, "linkedin"],
      );

      user = newUser.rows[0];
    }

    // STEP 4
    // CREATE JWT
    const jwsToken = generateToken(user)

    return res.status(200).json({
      success: true,
      token: jwsToken,
      user: {
        userID: user.user_id,
        name: user.full_name,
        email: user.email,
        picture: user.profile_image_url,
        verified: user.is_email_verified,
        joinDate: user.created_at,
      },
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "LinkedIn login failed",
    });
  }
};










// Login user

export const loginAccount = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await db.query("SELECT * FROM users WHERE email = $1", [
      email.toLowerCase().trim(),
    ]);

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const user = result.rows[0];

    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const jwsToken = generateToken(user);

    return res.status(200).json({
      success: true,
      token: jwsToken,
      user: {
        userID: user.user_id,
        name: user.full_name,
        email: user.email,
        picture: user.profile_image_url,
        verified: user.is_email_verified,
        joinDate: user.created_at,
      },
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
