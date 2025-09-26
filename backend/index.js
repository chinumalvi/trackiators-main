import express from 'express'
import mongoose from 'mongoose';
import cors from 'cors'
import { getActivity } from './controllers/activityController.js';
import { getDailystate } from './controllers/dailystateController.js';
// import { getDailystate } from './controllers/dailystateController.js';

const app = express()

const PORT = process.env.PORT || 5000;
await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/timechamp").then((res)=>{
    console.log("mongoose connected")
});

app.use(cors({origin:"*"}))
app.get("/api/getdata",async(req,res)=>{
    res.status(200).send({data:"success"})
})

app.get("/api/activities",getActivity)
app.listen(PORT,()=>{
    console.log(`app running on port ${PORT}`)
})


app.get("/api/dailystats",getDailystate)
app.listen(PORT,()=>{
    console.log(`app running on port ${PORT}`)
})