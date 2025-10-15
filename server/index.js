import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const CARTOON = []

app.get("/health",(req,res)=>{
    res.status(200).json({
        message:"Server is healthy!..."
    })
})

const connectDB = async() =>{
    const conn =await mongoose.connect(process.env.MONGODB_URI);
    if(conn){
        console.log("mongoDb connected Sucessfully")
    }
};

app.get("/cartoons",(req,res)=>{
    return res.status(200).json({
      status:true,
      data:CARTOON,
      message:"Cartoons fetched successfully"
    })
});

app.post("/cartoons",(req,res)=>{
    const {title,time,thumbnail,channel}=req.body;

    const newCartoons = {
        title,
        time,
        channel,
        thumbnail
    };

    CARTOON.push(newCartoons);

    return res.status(201).json({
        success : true,
        data : newCartoons,
        message : "cartoons created successfully"
    });

});
const PORT = process.env.PORT || 5002;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDB()
    
});