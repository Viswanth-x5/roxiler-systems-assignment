import { db } from "../config/db.js";

export const addOrUpdateRating = (user_id, store_id, rating, callback) => {
  const sql = `
    INSERT INTO Ratings (user_id, store_id, rating)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE rating = VALUES(rating)
  `;
  db.query(sql, [user_id, store_id, rating], callback);
};

export const getRatingsByStore = (storeId, callback) => {
  const sql = `
    SELECT r.*, u.name as user_name
    FROM Ratings r
    JOIN Users u ON r.user_id = u.id
    WHERE store_id = ?
  `;
  db.query(sql, [storeId], callback);
};
