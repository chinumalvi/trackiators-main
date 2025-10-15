import Activity from "../models/Activity.js";

// Controller to fetch activity data
export const getActivity = async (req, res) => {
  try {
    const { userId } = req.query;

    console.log("Query userId:", userId); // ✅ log userId received

    // Fetch activities for given userId, or empty object if not provided
    const query = userId ? { userId } : {};
    const activities = await Activity.find(query);

    console.log("Found activities:", activities); // ✅ log results

    res.status(200).json({ success: true, data: activities });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};
