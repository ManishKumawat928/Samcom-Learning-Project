import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import sendResponse from "../utils/sendResponse.js";
import userModel from "../models/authModel.js";

// Register User
export const Register = async (req, res) => {
  try {
    const { name, email, password, isAdmin } = req.body;

    if (!name || !email || !password) {
      sendResponse(res, false, "Missing Details");
    }
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      sendResponse(res, false, "Email already exists");
    }

    // /hassingPassword
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new userModel({
      name,
      email,
      password: hashedPassword,
      isAdmin,
    });
    await user.save();

    // token;
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    sendResponse(res, true, "Register Successfully", { user, token });
  } catch (error) {
    sendResponse(res, false, error.message);
  }
};

// Login User
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      sendResponse(res, false, "Missing Details");
    }
    const user = await userModel.findOne({ email });

    if (!user) {
      sendResponse(res, false, "Email is not found");
    }

    const isMatchPassword = await bcrypt.compare(password, user.password);
    if (!isMatchPassword) {
      sendResponse(res, false, "Password incorrect");
    }

    // token
    const token = jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    sendResponse(res, true, "Login Successfully", { user, token });
  } catch (error) {
    sendResponse(res, false, error.message);
  }
};

