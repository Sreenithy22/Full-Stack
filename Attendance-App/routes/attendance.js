const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/mark", (req, res) => {
  const { student_id, rollno, name, dept, status } = req.body;

  console.log("Incoming Data:", req.body); // 🔥 DEBUG

  const sql = `
    INSERT INTO attendance (student_id, rollno, name, dept, status)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [student_id, rollno, name, dept, status], (err, result) => {

    if (err) {
      console.error("DB ERROR:", err);

      if (err.code === "ER_DUP_ENTRY") {
        return res.json({ message: "Attendance already marked for today" });
      }

      return res.json({ message: "Database error" });
    }

    console.log("Inserted:", result);

    return res.json({ message: "Attendance marked successfully" });
  });
});

module.exports = router;