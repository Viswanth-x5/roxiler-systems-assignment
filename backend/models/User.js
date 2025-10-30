import { db } from "../config/db.js";

export const createUser = (user, callback) => {
  const { name, email, password, address, role } = user;
  const sql = `INSERT INTO Users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)`;
  db.query(sql, [name, email, password, address, role], (err, result) => {
    callback(err, result);
  });
};

export const findUserByEmail = (email, callback) => {
  const sql = `SELECT * FROM Users WHERE email = ?`;
  db.query(sql, [email], (err, results) => {
    callback(err, results[0]);
  });
};

export const getAllUsers = (callback) => {
  const sql = `SELECT id, name, email, address, role FROM Users`;
  db.query(sql, callback);
};
