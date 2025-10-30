import express from "express";
import { pool } from "../db.js";
import { authenticateJWT, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get(
  "/dashboard",
  authenticateJWT,
  authorizeRoles("owner"),
  async (req, res) => {
    try {
      const ownerId = req.user.id;

      const [[store]] = await pool.execute(
        "SELECT * FROM Stores WHERE owner_id = ? LIMIT 1",
        [ownerId]
      );

      if (!store) {
        return res.status(404).json({ message: "Store not found" });
      }

      const [ratings] = await pool.execute(
        `SELECT u.name AS userName, r.rating
         FROM Ratings r
         JOIN Users u ON r.user_id = u.id
         WHERE r.store_id = ?`,
        [store.id]
      );

      const total = ratings.reduce((sum, r) => sum + r.rating, 0);
      const avgRating = ratings.length ? total / ratings.length : 0;

      res.json({
        success: true,
        store,
        ratings,
        avgRating: Number(avgRating.toFixed(2)),
      });
    } catch (error) {
      console.error("❌ Owner dashboard error:", error);
      res.status(500).json({ message: "Internal server error" });
    }
  }
);

export default router;
