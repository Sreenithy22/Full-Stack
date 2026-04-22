const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/present/:dept", (req, res) => {
  const dept = req.params.dept;

  const sql = `
    SELECT name, rollno FROM attendance 
    WHERE dept=? AND status='Present'
  `;

  db.query(sql, [dept], (err, result) => {
    if (err) return res.send(err);

    res.send(result);
  });
});

module.exports = router;