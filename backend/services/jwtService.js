import jwt from "jsonwebtoken";
import "dotenv/config";

export const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user.user_id,
      email: user.email,
      fullName: user.full_name,
      userVerified: user.is_email_verified,
      createTime: user.created_at,
      picture: user.profile_image_url,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "15d",
    },
  );
};

export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};
