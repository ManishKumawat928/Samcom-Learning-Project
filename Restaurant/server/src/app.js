import express from "express";
const app = express();
import { config } from "dotenv";
config();
import cors from "cors";
import connectDB from "./config/conn.js";
import restaurantRouter from "./routers/restaurantRoute.js";
import userRouter from "./routers/authRoute.js";
import orderRoute from "./routers/orderRoute.js";
connectDB();

const corsOptions = {
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true,
};

// middlewares
app.use(express.json());
app.use(cors(corsOptions));

// routes
app.use("/auth/user", userRouter);
app.use("/api/restaurant", restaurantRouter);
app.use("/api/order", orderRoute);

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`server running on port no. ${port}`);
});
