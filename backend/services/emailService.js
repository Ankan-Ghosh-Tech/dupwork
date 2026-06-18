import nodemailer from "nodemailer";
import "dotenv/config";

const emailSender = nodemailer.createTransport({
  host: process.env.EMAIL_SMTP_HOST,
  port: Number(process.env.EMAIL_SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.EMAIL_SMTP_USER,
    pass: process.env.EMAIL_SMTP_PASSWORD,
  },
});

export const sendOTPEmail = async (email, otp) => {
  await emailSender.sendMail({
    from: process.env.EMAIL_SMTP_USER,
    to: email,
    subject: "Verify Your Email",
    html: `
          <div style="max-width:600px;margin:40px auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);"> <div style="background:#111827;padding:24px;text-align:center;"> <h1 style="color:#ffffff;margin:0;font-size:28px;"> dUpwork </h1> </div> <div style="padding:40px 30px;text-align:center;"> <h2 style="color:#111827;margin-bottom:16px;"> Verify Your Email Address </h2> <p style="color:#6b7280;font-size:16px;line-height:1.6;margin-bottom:30px;"> Thank you for joining dUpwork. Use the verification code below to complete your account setup. </p> <div style=" display:inline-block; background:#f3f4f6; border:2px dashed #d1d5db; padding:20px 40px; border-radius:10px; margin-bottom:30px; "> <span style=" font-size:36px; font-weight:bold; letter-spacing:8px; color:#111827; "> ${otp} </span> </div> <p style="color:#6b7280;font-size:15px;line-height:1.6;"> This verification code will expire in <strong>5 minutes</strong>. </p> <p style="color:#ef4444;font-size:14px;margin-top:20px;"> Never share this code with anyone. </p> </div> <div style=" background:#f9fafb; border-top:1px solid #e5e7eb; padding:20px; text-align:center; "> <p style="margin:0;color:#9ca3af;font-size:13px;"> © 2026 dUpwork. All rights reserved. </p> </div> </div>
        `,
  });
};
