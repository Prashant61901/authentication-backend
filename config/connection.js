// connection.js
import mysql from "mysql2/promise";   // ✅ use promise version
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection({
  host: "svr-securityupdate.mysql.database.azure.com",
  user: "update_master",
  password: "P@ssw0rdIsNOTs@fe!2025",
  database: process.env.DB_NAME || "jwt_demo",
});

console.log("✅ MySQL Connected...");

export default connection;
