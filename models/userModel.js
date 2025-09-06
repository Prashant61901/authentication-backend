// userModel.js
import mysql from "mysql2";

// use the global db connection created in db.js
const createUser = (name, email, password, callback) => {
  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  global.db.query(sql, [name, email, password], callback);
};

const findUserByEmail = (email, callback) => {
  const sql = "SELECT * FROM users WHERE email = ?";
  global.db.query(sql, [email], callback);
};

// ✅ Export as named functions (so controller can import them)
export { createUser, findUserByEmail };
