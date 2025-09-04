const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
// connect db
const connectDB = require("./db/conn");
const router = require("./routes/authRoute");
connectDB();

app.use(express.json());
app.use("/auth", router);

const port = process.env.PORT || 3000;


app.listen(port, () => {
  console.log(`server running on port no. ${port}`);
});
