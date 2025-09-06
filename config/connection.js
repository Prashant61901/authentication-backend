// connection.js
import mysql from "mysql2/promise";   // ✅ use promise version
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Pass@619",
  database: process.env.DB_NAME || "jwt_demo",
});

console.log("✅ MySQL Connected...");

export default connection;
