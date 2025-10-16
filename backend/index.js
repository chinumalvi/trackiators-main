import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { getActivity } from './controllers/activityController.js';
import { getDailystate } from './controllers/dailystateController.js';
import authRouter from './routes/auth-routes.js';
import { getDailySummary } from './controllers/dailysummaryController.js';
 
const app = express();
const PORT = process.env.PORT || 5000;
 
// ✅ MongoDB connect
await mongoose
  .connect(
    process.env.MONGO_URI ||
      'mongodb+srv://chandrakantawebiators1_db_user:mYYukxkidO3ZQ357@cluster0.g4vafto.mongodb.net/timetracker'
  )
  .then(() => console.log('✅ mongoose connected'))
  .catch((err) => console.error('MongoDB connection error:', err));
 
// ✅ Middlewares
app.use(express.json());
 
// ✅ FIXED CORS CONFIG
app.use(
  cors({
    origin: 'http://localhost:5173', // your React app
    credentials: true,              // allow cookies & auth headers
  })
);
 
// ✅ Routes
app.use('/api/auth', authRouter);
app.get('/api/getdata', (req, res) => res.status(200).send({ data: 'success' }));
app.get('/api/activities', getActivity);
app.get('/api/dailysummaries', getDailySummary);
app.get('/api/dailystats', getDailystate);

 
// ✅ Start Server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));