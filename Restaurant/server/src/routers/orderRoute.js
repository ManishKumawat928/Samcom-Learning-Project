import expresss from "express";
import auth from "../middlewares/authMiddleware.js";
import {
  orderCancel,
  orderCreate,
  orderGet,
  orderUpdate,
} from "../controllers/orderController.js";

const adminRouter = expresss();

adminRouter.get("/get/:id", auth, orderGet);
adminRouter.post("/create", auth, orderCreate);
adminRouter.put("/update/:id", auth, orderUpdate);
adminRouter.delete("/delete/:id", auth, orderCancel);




export default adminRouter;
