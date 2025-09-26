
// electron/services/db/dailyStats.model.js
import mongoose from "mongoose";

const DailyStatsSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  dateStr: { type: String, required: true }, // YYYY-MM-DD in user's local time
  productiveMs: { type: Number, default: 0 },
  breakMs: { type: Number, default: 0 },
}, { timestamps: true });

DailyStatsSchema.index({ userId: 1, dateStr: 1 }, { unique: true });

export default mongoose.model("DailyStats", DailyStatsSchema);