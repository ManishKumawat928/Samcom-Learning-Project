import express from "express";
import {
  createRestaurant,
  deleteRestaurant,
  getAllDatasRestaurant,
  getDataRestaurant,
  updateRestaurant,
} from "../controllers/restaurantController.js";
import auth from "../middlewares/authMiddleware.js";
const restaurantRouter = express.Router();

restaurantRouter.post("/create", auth,createRestaurant);
restaurantRouter.get("/get-all-data",auth, getAllDatasRestaurant);
restaurantRouter.get("/get-data/:id",auth, getDataRestaurant);
restaurantRouter.put("/update/:id",auth, updateRestaurant);
restaurantRouter.delete("/delete/:id",auth, deleteRestaurant);

export default restaurantRouter;
