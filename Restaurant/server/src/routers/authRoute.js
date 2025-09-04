import express from "express";
import { Login, Register } from "../controllers/authController.js";
const userRouter = express.Router();

userRouter.post("/register", Register);
userRouter.post("/login", Login);
userRouter.post("/update-password");

export default userRouter;
