import dotenv from "dotenv";
import express from "express";

dotenv.config({
    path:"./.env"
});
let myusername=process.env.MY_USERNAME;
console.log("Value:",myusername);

const app=express();
const port=process.env.PORT || 3000;

app.get("/",(req,res)=>{
    res.send("Hello world!");
});
app.get("/instagram",(req,res)=>{
    res.send("You are directed to instagram");
});

app.listen(port,()=>{
    console.log(`Example app listering on port http://localhost:${port}`);
})