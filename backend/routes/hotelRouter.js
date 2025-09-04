import expres from "express";
import { createHotelData, deleteHotelData, getHotelData, getsHotelData, updateHotelData } from "../controllers/userController.js";
import userAuth from "../middlewares/auth.js";

const userRouter = expres.Router();
userRouter.post("/create", userAuth,createHotelData);
userRouter.get("/gets", userAuth,getsHotelData);
userRouter.get("/get/:id", userAuth,getHotelData);
userRouter.put("/update/:id", userAuth,updateHotelData);
userRouter.delete("/delete/:id", userAuth,deleteHotelData);




export default userRouter;
