
const express = require("express");

const fs= require("fs");
const path=require("path");

const app = express();
app.use(express.urlencoded({extended : true  }));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname,"homepage.html"))});

app.get("/loginpage", (req, res) => {
    res.sendFile(path.join(__dirname,"loginpage.html"))});

app.post("/submit",(req,res)=>{
    const {username, password}=req.body;
    const data= `Username:${username},Password:${password}`
    fs.appendFileSync("text.txt", data);
    res.redirect("/submitedpage");
})
app.get("/submitedpage",(req,res)=>{
    res.sendFile(path.join(__dirname,"submitedpage.html"))
    //res.redirect("/");
})
app.post("/register",(req,res)=>{
    const{fullname, fathername, mothername, address,phone}=req.body;
    const data=`Fullname:${fullname}, Mothername:${mothername}, Address:${address},Phone:${phone}`
    fs.appendFileSync("registered.txt",data);
    res.redirect("/");
})

app.listen(3000, () => {
  console.log("Server is running at the Port 3000");
});
