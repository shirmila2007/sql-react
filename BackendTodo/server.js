const express = require("express");
const mysql =require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");

const app= express();
app.use(bodyParser.json());
app.use(cors());
const db =mysql.createConnection({host:"localhost",user:'root',password:"12345",database:"todo"
});

db.connect((err)=>{
    if(err){
        console.errror("Database connection failed:",err);
    }else{
        console.log("Connected to database.");
    }
});

app.post("/post_task",(req,res)=>{
    const { task, priority, status}=req.body;
    const sql ="insert into data (task,priority,status) values (?,?,?)";
    db.query(sql, [task, priority,status],(err, result)=>{
        if(err){
            res.status(500).send("Error inserting data");
        }else{
            res.status(200).send("Task added successfully");
        }
    });
});

app.get("/get-task",(req,res)=>{
    const sql= "select * from data";
    db.query(sql,(err, result)=>{
        if(err){
            console.error("Enter fetching data:",err);
            res.status(500).send("Error fetching students");
        }else{
            res.status(200).json(result);
        }
    });
});

app.put("/put-task/:id",(req,res)=>{
    const { id } =req.params;
    const {task, priority, status}= req.body;
    const sql ="update data set task=?, priority=?, status=? where id=?";
    db.query(sql, [task, priority, status], (err, result)=>{
        if(err){
            console.error("Error updating task:",err);
            res.status(500).send("Error updating task");
        }else{
            res.status(200).send("Data updated successfully!");
        }
    });
});


app.delete("/delete-task/:id",(req,res)=>{
    const { id }=req.params;
    const sql="delete from data where id=?";
    db.query(sql, [id], (err,result)=>{
        if(err){
            console.error("Error  deleting task:",err);
            res.status(500).send("Error deleting task");
        }else{
            res.status(200).send("Task deleted successfully!");
        }
    });
});

const PORT = 3000;
app.listen(PORT, ()=>{
    console.log(`Server isrunning on port ${PORT}`);
});