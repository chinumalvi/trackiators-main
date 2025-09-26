import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  userId: { type: String, required: true },  // later you can connect with login system
  startTime: { type: Date, default: Date.now },
  endTime: Date,
  spentTime: Number,
  userActivityStatus: { type: String, enum: ["Active", "Idle", "Away"], default: "Active" },
  workingStatus: { type: String, enum: ["Working", "Break"], default: "Working" },
  reasonStatus: { type: String, default: "" },
    //  new field for screenshot
  screenshotPath: { type: String, default: null },
});

export default mongoose.model("Activity", activitySchema);
