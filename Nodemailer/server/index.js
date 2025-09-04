const express = require("express");
const app = express();
const dotenv = require("dotenv");
dotenv.config();
const sendMail = require("./controllers/sendMails");
// connect db
const connectDB = require("./db/conn");
const auhtRouter = require("./routes/authRoute");
connectDB();

app.use(express.json());
app.use('/',auhtRouter)



const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`server running on port no. ${port}`);
});
