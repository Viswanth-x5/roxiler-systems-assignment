import express from "express";
import { pool } from "../db.js";

const router = express.Router();

// Admin Dashboard Stats
router.get("/stats", async (req, res) => {
  try {
    const [[{ totalUsers }]] = await pool.query("SELECT COUNT(*) as totalUsers FROM users");
    const [[{ totalStores }]] = await pool.query("SELECT COUNT(*) as totalStores FROM stores");
    const [[{ totalRatings }]] = await pool.query("SELECT COUNT(*) as totalRatings FROM ratings");

    res.json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (error) {
    console.error("❌ Admin stats error:", error);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

export default router;
