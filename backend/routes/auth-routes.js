import express from "express";
import { registerUser, loginUser, fetchAllUser } from "../controllers/authController.js";
 
const router = express.Router();
 
router.post("/register", registerUser);
router.post("/login", loginUser); // ✅ added login route
router.get("/user",fetchAllUser);
 
export default router;