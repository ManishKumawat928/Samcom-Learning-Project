import express from "express";
const app = express();

// databse connection
import connectDB from "./db/conn.js";
connectDB();

import dotenv from "dotenv";
dotenv.config();

import uploadRouter from "./routes/uploadRoute.js";
import router from "./routes/streamNode.js";

app.use(express.urlencoded({ extended: true }));

// app.use("/", uploadRouter);
app.use("/", router);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
