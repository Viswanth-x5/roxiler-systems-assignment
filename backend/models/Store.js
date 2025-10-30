import { db } from "../config/db.js";

export const createStore = (store, callback) => {
  const { name, email, address, owner_id } = store;
  const sql = `INSERT INTO Stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)`;
  db.query(sql, [name, email, address, owner_id], callback);
};

export const getStoresWithRatings = (callback) => {
  const sql = `
    SELECT s.*, IFNULL(AVG(r.rating), 0) as average_rating
    FROM Stores s
    LEFT JOIN Ratings r ON s.id = r.store_id
    GROUP BY s.id
  `;
  db.query(sql, callback);
};
