import express from "express";
import cors from "cors";
import "dotenv/config";
import db from "./database/connection.js";
import auth_router from "./routes/auth.routes.js";
import formRouter from "./routes/form.routes.js";
import adminRouter from "./routes/admin.routes.js";
import cookieParser from "cookie-parser";
import path from 'path'

// express
const app = express();
const PORT = process.env.SERVER_PORT;

// Connect frontend to backend across the server.
app.use(
  cors({
    origin: process.env.FRONTEND_SERVER_URL,
    credentials: true,
  }),
);

// Connect database
db.connect((err) => {
  if (err) {
    console.log("Database connection fails", err.message);
  } else {
    console.log("Database connected");
  }
});

// JSON USE
app.use(express.json());
app.use(cookieParser());

// Connect router and controller to server
app.use("/", auth_router);
app.use("/", formRouter);
app.use("/", adminRouter);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.post("/contact/form", (req, res) => {
  const { fullName, email, countryCode, phoneNo, reason } = req.body;

  res.status(200).json({
    success: true,
    message: "Form submitted successfully",
  });
});

app.post("/signup", (req, res) => {
  const { fullName, email, password } = req.body;

  console.log(req.body.email);
  res.status(200).json({
    success: true,
    message: "Form submitted successfully",
  });
});

app.listen(PORT, () => {
  console.log(`server is running ${PORT}`);
});
