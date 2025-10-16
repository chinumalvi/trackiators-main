import DailySummary from "../models/DailySummary.js"; // ✅ Import your model

// ===============================
// Controller: getDailySummary
// Fetches daily summary data from DB
// ===============================
export const getDailySummary = async (req, res) => {
  try {
    // ✅ Extract query parameters (like userId, date, etc.)
    const { userId, date, startDate, endDate } = req.query;

    console.log("📥 Incoming Query:", req.query);

    // ✅ Build MongoDB query dynamically based on provided params
    const query = {};

    if (userId) query.userId = userId;
    if (date) query.date = date

    // 🗓 Filter for a specific date (exact day)
    // if (date) {
    //   const startOfDay = new Date(date);
    //   startOfDay.setHours(0, 0, 0, 0);

    //   const endOfDay = new Date(date);
    //   endOfDay.setHours(23, 59, 59, 999);

    //   query.date = { $gte: startOfDay, $lte: endOfDay };
    // }

    // 📆 Filter for date range (weekly/monthly/date range)
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    // ✅ Fetch summaries from database
    console.log(query,"quert--")
    const summaries = await DailySummary.find(query).sort({ date: 1 });

    console.log("✅ Found summaries:", summaries.length);

    res.status(200).json({
      success: true,
      count: summaries.length,
      data: summaries,
    });
  } catch (err) {
    console.error("❌ Error fetching daily summary:", err);
    res.status(500).json({ success: false, message: err.message });
  }
};
