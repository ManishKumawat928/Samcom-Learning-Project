import jwt from "jsonwebtoken";
import sendResponse from "../utils/sendResponse.js";

const auth = async (req, res, next) => {
  const token = req.header("Authorization");
  if (!token) sendResponse(res, "Unauthorized", false);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    sendResponse(res, "Invalid token", false);
  }
};

export default auth;
