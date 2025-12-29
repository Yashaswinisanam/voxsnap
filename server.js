const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
 host:"localhost",
 user:"root",
 password:"YOUR_MYSQL_PASSWORD",
 database:"voxsnap"
});

db.connect(()=>console.log("MySQL Connected"));

// AUTH MIDDLEWARE
function verify(req,res,next){
 const token = req.headers.authorization;
 if(!token) return res.status(401).json({msg:"No token"});
 jwt.verify(token,"secret",(err,dec)=>{
  if(err) return res.status(401).json({msg:"Bad token"});
  req.user=dec;
  next();
 });
}
// TEST ROUTE
app.get("/test",verify,(req,res)=>{
    res.json({msg:"Hello User "+req.user.id});
});

    // REGISTER
app.post("/register", async(req,res)=>{
 const hash = await bcrypt.hash(req.body.password,10);
 db.query("INSERT INTO users(username,password) VALUES(?,?)",
  [req.body.username,hash],err=>{
   if(err) return res.status(400).send("User exists");
   res.send("ok");
 });
});

// LOGIN
app.post("/login",(req,res)=>{
 const {username,password}=req.body;

 db.query("SELECT * FROM users WHERE username=?",[username],async(err,r)=>{
  if(err || r.length===0)
    return res.status(401).json({msg:"Invalid username"});

  const ok = await bcrypt.compare(password,r[0].password);
  if(!ok)
    return res.status(401).json({msg:"Wrong password"});

  const token = jwt.sign({id:r[0].id},"secret",{expiresIn:"2h"});
  res.json({token});
 });
});

// CREATE POLL
app.post("/poll",verify,(req,res)=>{
 const {q,img,o1,o2}=req.body;

 if(!q || !o1 || !o2)
   return res.status(400).json({msg:"Missing fields"});

 db.query(
  "INSERT INTO polls(question,image,opt1,opt2,owner) VALUES(?,?,?,?,?)",
  [q,img,o1,o2,req.user.id],
  err=>{
    if(err){
      console.log(err);
      return res.status(500).json({msg:"DB error"});
    }
    res.json({msg:"posted"});
  }
 );
});
// GET POLLS

app.get("/polls",(req,res)=>{
 db.query(
  "SELECT polls.*, users.username FROM polls JOIN users ON polls.owner=users.id ORDER BY polls.id DESC",
  (e,r)=>res.json(r)
 );
});

app.listen(5000,()=>console.log("Server Running"));