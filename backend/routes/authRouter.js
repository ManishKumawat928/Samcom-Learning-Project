import expres from "express";
import { Login, Register } from "../controllers/authController.js";

const authRouter = expres.Router();

authRouter.post("/register", Register);
authRouter.post("/login", Login);


export default authRouter;
