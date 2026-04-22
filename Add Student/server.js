const express = require('express');
const mysql=require('mysql2');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json());
const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'student_db'
});

db.connect(err=> {
    if(err) console.log(err);
    else console.log('MySql CONNECTED');
});

app.post('/add-student', (req,res)=> {
    const {name,email}=req.body;
    const sql='INSERT INTO students (name,email) VALUES (?,?)';
    db.query(sql,[name,email],(err,result) => {
        if(err) res.send(err);
        else res.send('Student Added');
    });
});

app.get('/students', (req,res)=> {
    db.query('SELECT * FROM students',(err,result)=>{
        if(err) res.send(err);
        else res.json(result);
    });
});

app.listen(3000,()=> {
    console.log('SERVER RUNNING ON PORT 3000');
});

