// electron/services/db/connection.js
const mongoose = require("mongoose");

/**
 * Connect to MongoDB using Mongoose
 * @param {string} uri - MongoDB connection string
 */
async function connectDB(uri) {
  try {
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(" MongoDB Connected");
  } catch (err) {
    console.error(" MongoDB Connection Error:", err.message);
    process.exit(1); // exit app if DB fails
  }
}

module.exports = connectDB;
