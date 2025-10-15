import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());
app.use(cors({ origin: "http://localhost:3000", credentials: true }));

// Health Check
app.get("/", (req, res) => res.send("Backend (Auth + Admin) Running 🚀"));

// ======================
// ROUTES
// ======================
app.use("/api/auth", authRoutes);       // all auth routes: register, login, forgot/reset password
app.use("/api/students", studentRoutes);
app.use("/api/teachers", teacherRoutes);

// ======================
// SERVER START
// ======================
app.listen(PORT, () =>
  console.log(`✅ Server running on http://localhost:${PORT}`)
);
