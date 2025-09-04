import bcrypt from "bcryptjs";
import userModel from "../models/user.js";
import jwt from "jsonwebtoken";
import { sendResponse } from "../utils/response.js";

export const Register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return sendResponse(res, false, "Missing Details");
    }
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return sendResponse(res, false, "Email already exists");
    }

    // /hassingPassword
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new userModel({ name, email, password: hashedPassword });
    await user.save();

    // token;
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return sendResponse(res, true, "Register Successfully", { user, token });
  } catch (error) {
    return sendResponse(res, false, error.message);
  }
};
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendResponse(res, false, "Missing Details");
    }
    const user = await userModel.findOne({ email });

    if (!user) {
      return sendResponse(res, false, "Email is not found");
    }

    const isMatchPassword = await bcrypt.compare(password, user.password);
    if (!isMatchPassword) {
      return sendResponse(res, false, "Password incorrect");
    }

    // token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return sendResponse(res, true, "Login Successfully", {user, token });
  } catch (error) {
    return sendResponse(res, false, error.message);
  }
};
