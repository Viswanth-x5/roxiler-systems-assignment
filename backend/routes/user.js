// routes/user.js
import express from "express";
import { pool } from "../db.js";
import { authenticateJWT } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/stores", authenticateJWT, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT s.id, s.name, 
        COALESCE(AVG(r.rating), 0) AS avgRating
      FROM Stores s
      LEFT JOIN Ratings r ON s.id = r.store_id
      GROUP BY s.id
    `);
    res.json(rows);
  } catch (error) {
    console.error("❌ Failed to fetch stores:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
