const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "127.0.0.1",   // 🔥 CHANGE THIS (not localhost)
  user: "root",
  password: "",        // put your MySQL password
  database: "attendance_db"
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("MySQL Connected...");
});

module.exports = db;