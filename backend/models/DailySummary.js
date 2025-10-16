const mongoose = require("mongoose");
 
const timeFrameSchema = new mongoose.Schema({
  start: Date,
  end: Date,
  status: { type: String, enum: ["productive", "idle", "neutral", "away"] },
  reason: { type: String, default: "" },
  isWorkingIdle: { type: Boolean, default: false },
  idlePeriods: [
    {
      start: Date,
      end: Date,
      durationMs: Number,
      reason: { type: String, default: "" },
      isWorking: { type: Boolean, default: false },
    },
  ],
});
 
const dailySummarySchema = new mongoose.Schema({
  userId: { type: String, required: true },
  date: { type: String, required: true }, // e.g., "2025-10-15":
  startTime: { type: String, required: true },
  totalWorkingMinutes: { type: Number, default: 0 },
  productiveMinutes: { type: Number, default: 0 },
  idleMinutes: { type: Number, default: 0 },
  neutralMinutes: { type: Number, default: 0 },
  awayMinutes: { type: Number, default: 0 },
  timeline: [timeFrameSchema],
  lastUpdated: { type: Date, default: Date.now },
});
 
module.exports = mongoose.model("DailySummary", dailySummarySchema);
 