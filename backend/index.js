import express from "express";
import authRouter from "./routes/authRouter.js";
import  { config } from "dotenv";
config();

const app = express();
const port = process.env.PORT;

import connectDB from "./db/conn.js";
import userRouter from "./routes/hotelRouter.js";

connectDB();

app.use(express.json());




app.use("/api/auth", authRouter);
app.use("/api", userRouter);

app.listen(port, () => console.log(`Server started on PORT:${port}`));


