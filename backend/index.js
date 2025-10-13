import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { getActivity } from './controllers/activityController.js';
import { getDailystate } from './controllers/dailystateController.js';
import authRouter from './routes/auth-routes.js'; // register + login routes

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ MongoDB connect
await mongoose
  .connect(
    process.env.MONGO_URI ||
      'mongodb+srv://chandrakantawebiators1_db_user:mYYukxkidO3ZQ357@cluster0.g4vafto.mongodb.net/timetracker'
  )
  .then(() => {
    console.log('✅ mongoose connected');
  })
  .catch((err) => console.error('MongoDB connection error:', err));

// ✅ Middlewares
app.use(express.json());
app.use(cors({ origin: '*'}));

// ✅ Routes
app.use('/api/auth', authRouter); // now includes both register & login

app.get('/api/getdata', async (req, res) => {
  res.status(200).send({ data: 'success' });
});

app.get('/api/activities', getActivity);
app.get('/api/dailystats', getDailystate);

// ✅ Only one app.listen
app.listen(PORT, () => {
  console.log(`🚀 app running on port ${PORT}`);
});
