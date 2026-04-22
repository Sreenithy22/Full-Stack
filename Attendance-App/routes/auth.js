const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/login", (req, res) => {
  const { rollno, password } = req.body;

  const sql = "SELECT * FROM students WHERE rollno=? AND password=?";
  
  db.query(sql, [rollno, password], (err, result) => {
    if (err) return res.send(err);

    if (result.length > 0) {
      res.send({ success: true, student: result[0] });
    } else {
      res.send({ success: false });
    }
  });
});

module.exports = router;