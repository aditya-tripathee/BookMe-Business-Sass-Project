import express from "express";
import dotenv from "dotenv";
import connectDB from "./DB/db.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;


app.get("/",(req,res)=>{
    res.send("Hello from BookMe Sass App ! ");
});

// db 

// server 
app.listen(PORT, ()=>{
    console.log("Server is running on PORT",PORT);
});

// db 
await connectDB();