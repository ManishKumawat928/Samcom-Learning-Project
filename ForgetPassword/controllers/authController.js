const userModel = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const sendMail = require("../utils/sendMail");
const sendResponse = require("../utils/sendRespone");

// Register
const Register = async (req, res) => {
  const lang = req.headers["accept-language"] || "hi";
  console.log(lang);

  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    // return res.status(400).json({ msg: "Please fill all fields" });
    // return sendResponse(res, 400, false, "Please fill all fields");
    return sendResponse(res, 400, false, "FILL_ALL_FIELDS", lang);
  }

  try {
    // Check if user already exists
    const userExist = await userModel.findOne({ email });
    if (userExist) {
      // return res.status(400).json({ msg: "User already exists" });
      // return sendResponse(res, 400, false, "User already exists");
      return sendResponse(res, 400, false, "EMAIL_ALREADY_EXISTS", lang);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new userModel({
      name,
      email,
      password: hashedPassword,
      isVerified: false,
    });

    await user.save();

    // Generate  token
    const token = jwt.sign({ id: user._id, email }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    // verify emal
    await sendMail(email, "verify", token);

    // res.status(200).json({
    //   msg: "User registered successfully.Please verify your email",
    //   token,
    // });
    // sendResponse(
    //   res,
    //   200,
    //   true,
    //   "User registered successfully. Please verify your email",
    //   token
    // );
    sendResponse(res, 200, true, "REGISTERED_SUCCESSFULLY", lang, token);
  } catch (error) {
    console.error(error);
    // res.status(400).json({ msg: "Server error" });
    sendResponse(res, 400, false, "Server error");
  }
};

// Verify Email
const VerifyEmail = async (req, res) => {
  const lang = req.headers["accept-language"] || "hi";

  const { token } = req.params;
  if (!token) {
    // return res.status(400).json({ msg: "No token provided" });
    // sendResponse(res, 400, false, "No token provided");
    return sendResponse(res, 400, false, "TOKEN", lang);
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    const user = await userModel.findOne({ email: decode.email });
    if (!user) {
      // return res.status(404).json({ msg: "User not found" });
      // return sendResponse(res, 400, false, "User not found ");
      return sendResponse(res, 400, false, "USER_NOT_FOUND", lang);
    }

    if (user.isVerified) {
      // return res.status(400).json({ msg: "Email already verified" });
      // return sendResponse(res, 400, false, "Email already verified");
      return sendResponse(res, 400, false, "EMAIL_ALREADY_VERIFIED", lang);
    }
    user.isVerified = true;
    await user.save();
    // res.status(200).json({ msg: "Email verified successfully" });
    // sendResponse(res, 200, true, "Email verified successfully");
    sendResponse(res, 200, true, "EMAIL_VERIFIED", lang);
  } catch (error) {
    console.error(error);
    // return res.status(400).json({ msg: "Server error" });
    // sendResponse(res, 400, false, "Server error");
    sendResponse(res, 400, false, "SERVER_ERROR", lang);
  }
};
// Login
const Login = async (req, res) => {
  const lang = req.headers["accept-language"] || "hi";

  const { email, password } = req.body;
  if (!email || !password) {
    // return res.status(400).json({ msg: "Please fill all fields" });
    // return sendResponse(res, 400, false, "Please fill all fields");
    return sendResponse(res, 400, false, "FILL_ALL_FIELDS", lang);
  }
  try {
    const user = await userModel.findOne({ email });
    if (!user) {
      // return res.status(400).json({ msg: "User not found" });
      // return sendResponse(res, 400, false, "User not found");
      return sendResponse(res, 400, false, "USER_NOT_FOUND", lang);
    }
    if (!user.isVerified) {
      // return res.status(403).json({ msg: "Please verify your email" });
      // return sendResponse(res, 400, false, "Please verify your email");
      return sendResponse(res, 400, false, "VERIFY_EMAIL", lang);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // return res.status(400).json({ msg: "Invalid credentials" });
      // return sendResponse(res, 400, false, "Invalid credentials");
      return sendResponse(res, 400, false, "INVALID_PASSWORD", lang);
    }

    // generate a token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });
    // res.status(200).json({ msg: "User login successfully", token });
    // sendResponse(res, 200, true, "User login successfully", token);
    sendResponse(res, 200, true, "LOGIN_SUCCESSFULLY", lang, token);
  } catch (error) {
    console.error(error);
    // res.status(500).json({ msg: "Server error" });
    // sendResponse(res, 400, false, "Server error");
    sendResponse(res, 400, false, "SERVER_ERROR", lang);
  }
};

// Forgot Password 

const ForgotPassword = async (req, res) => {
  const lang = req.headers["accept-language"] || "hi";

  const { email } = req.body;
  if (!email) {
    // return res.status(400).json({ msg: "Please provide email" });
    // return sendResponse(res, 400, false, "Please provide email");
    return sendResponse(res, 400, false, "PROVIDE_EMAIL", lang);
  }
  try {
    const user = await userModel.findOne({ email });
    // check right user email
    if (!user) {
      // return res.status(404).json({ msg: "User not found" });
      // return sendResponse(res, 404, false, "User not found");
      return sendResponse(res, 404, false, "USER_NOT_FOUND", lang);
    }

    // check verified email
    if (!user.isVerified) {
      // return res.status(403).json({ msg: "Please verify your email" });
      // return sendResponse(res, 403, false, "Please verify your email");
      return sendResponse(res, 403, false, "VERIFY_EMAIL", lang);
    }

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "10m",
    });

    // resetToken generate in database
    user.resetToken = token;
    user.resetTokenExpiration = Date.now() + 60 * 1000 * 10; // 10 minutes
    await user.save();

    // Send email
    await sendMail(email, "reset", token);
    // res.status(200).json({ msg: "Reset password email sent" });
    // sendResponse(res, 200, true, "Reset password email sent");
    sendResponse(res, 200, true, "RESET_PASSWORD", lang);
  } catch (error) {
    // res.status(500).json({ msg: "Server error" });
    // sendResponse(res, 500, false, "Server error");
    sendResponse(res, 500, false, "SERVER_ERROR", lang);
    console.log(error);
  }
};

// Reset Password
const ResetPassword = async (req, res) => {
  const lang = req.headers["accept-language"] || "hi";

  const { token } = req.params;
  const { password } = req.body;
  if (!token || !password) {
    // return res.status(400).json({ msg: "Please provide token and password" });
    // return sendResponse(res, 400, false, "Please provide token and password");
    return sendResponse(res, 400, false, "PROVIDE_TOKEN_PASSWORD", lang);
  }

  try {
    const user = await userModel.findOne({ resetToken: token });

    // check reset token and resetToekn expiration date
    if (!user || user.resetTokenExpiration < Date.now()) {
      // return res.status(400).json({ msg: "Invalid or expired token" });
      // return sendResponse(res, 400, false, "Invalid or expired token");
      return sendResponse(res, 400, false, "INVALID_TOKEN", lang);
    }

    // hash the password
    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;

    // after the password reset using token than reset token and expiration date will
    //  be updated for the user can not again reset the password usign same reset link
    user.resetToken = null;
    user.resetTokenExpiration = null;

    await user.save();
    // res.status(200).json({ msg: "Password reset successfully" });
    // sendResponse(res, 200, true, "password reset successfully");
    sendResponse(res, 200, true, "PASSWORD_RESET_SUCCESS", lang);
  } catch (error) {
    console.error(error);
    // res.status(500).json({ msg: "Server error" });
    // sendResponse(res, 500, false, "server error");
    sendResponse(res, 500, false, "SERVER_ERROR", lang);
  }
};

module.exports = {
  Register,
  Login,
  ForgotPassword,
  ResetPassword,
  VerifyEmail,
};
