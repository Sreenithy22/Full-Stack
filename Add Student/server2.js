const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// DB CONNECTION
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'studentlogin_db'
});

db.connect(err => {
    if (err) {
        console.log(err);
    } else {
        console.log('MySQL Connected');
    }
});


// 🔐 LOGIN CHECK ONLY
app.post('/login', (req, res) => {
    const { name, email, password } = req.body;

    const sql = 'SELECT * FROM studentslogin WHERE name = ? AND email = ? AND password = ?';

    db.query(sql, [name, email, password], (err, result) => {
        if (err) {
            res.send(err);
        } else {
            if (result.length > 0) {
                res.send('✅ Password Verified');
            } else {
                res.send('❌ Not Verified');
            }
        }
    });
});


// START SERVER
app.listen(3000, () => {
    console.log('Server running on port 3000');
});