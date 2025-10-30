// ===============================
// 📁 Server Entry Point (index.js)
// ===============================

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db.js";

// 📌 Route Imports
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import ownerRoutes from "./routes/owner.js";
import userRoutes from "./routes/user.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 🧰 Global Middleware
app.use(cors());
app.use(express.json());

// 🧪 Test Database Connection
const testDB = async () => {
  try {
    const [rows] = await pool.query("SELECT 2 + 2 AS solution");
    console.log(`✅ MySQL Connected. Test: ${rows[0].solution}`);
  } catch (err) {
    console.error("❌ DB connection failed:", err.message);
  }
};
testDB();

// 🧭 API Routes
console.log("✅ Mounting routes...");
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/owner", ownerRoutes);
app.use("/api/user", userRoutes); // cleaned up unnecessary trailing slash

// 🚫 404 Fallback
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// 🚀 Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
