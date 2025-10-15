// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const User = require("../../models/User");
 
import User from "../models/User.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
 

//register
export const editUser = async (req, res) => {
  const { userName, email } = req.body;
  const userId = req.user.id; // comes from authMiddleware
  try {
    // check if new email already exists (and is not the current user)
    const existingUser = await User.findOne({ email });
    if (existingUser && existingUser._id.toString() !== userId) {
      return res.json({
        success: false,
        message: "Email already taken by another user!",
      });
    }
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { userName, email },
      { new: true }
    );
    res.json({
      success: true,
      message: "User details updated successfully",
      user: {
        id: updatedUser._id,
        userName: updatedUser.userName,
        email: updatedUser.email,
        role: updatedUser.role,
      },
    });
  } catch (e) {
    // console.log(e);
    res.status(500).json({
      success: false,
      message: "Failed to update user details",
    });
  }
};
export const registerUser = async (req, res) => {
  const { userName, email, passwordhash,role } = req.body;
console.log(userName, email, passwordhash,role,"got-")
  try {
    const checkUser = await User.findOne({ email });
    if (checkUser)
      return res.json({
        success: false,
        message: "User Already exists with the same email! Please try again",
      });
    const hashPassword = await bcrypt.hash(passwordhash, 12);
    const newUser = new User({
      username:userName,
      email,
      passwordHash: hashPassword,
      role:"admin"
    });
    await newUser.save();
    res.status(200).json({
      success: true,
      message: "Registration successful",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Some error occured",
    });
  }
};
//login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
 
  try {
    const checkUser = await User.findOne({ email });
    if (!checkUser) {
      return res.json({
        success: false,
        message: "User doesn't exist! Please register first.",
      });
    }
 
    const isMatch = await bcrypt.compare(password, checkUser.passwordHash);
    if (!isMatch) {
      return res.json({
        success: false,
        message: "Incorrect password! Please try again.",
      });
    }
 
    const token = jwt.sign(
      {
        id: checkUser._id,
        role: checkUser.role,
        email: checkUser.email,
        username: checkUser.username,
      },
      process.env.CLIENT_SECRET_KEY || "CLIENT_SECRET_KEY",
      { expiresIn: "1d" }
    );
 
    res
      .cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      })
      .json({
        success: true,
        message: "Logged in successfully",
        user: {
          id: checkUser._id,
          username: checkUser.username,
          email: checkUser.email,
          role: checkUser.role,
        },
      });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({
      success: false,
      message: "Some internal error occurred while logging in.",
    });
  }
};
//logout
export const logoutUser = (req, res) => {
  res.clearCookie("token").json({
    success: true,
    message: "Logged out successfully!",
  });
};
//auth middleware
const authMiddleware = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token)
    return res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });
  try {
    const decoded = jwt.verify(token, "CLIENT_SECRET_KEY");
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Unauthorised user!",
    });
  }
};
 
export const fetchAllUser = async (req, res) => {
  try {
    const listOfUser = await User.find({});
    res.status(200).json({
      success: true,
      data: listOfUser,
    });
  } catch (e) {
    // console.log(e);
    res.status(500).json({
      success: false,
      message: "Error occured",
    });
  }
};
