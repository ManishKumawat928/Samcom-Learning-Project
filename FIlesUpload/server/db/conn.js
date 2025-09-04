import mongoose from "mongoose";
// Connect to MongoDB
const connectDB = () => {
  mongoose
    .connect("mongodb://127.0.0.1:27017/files")
    .then(() => console.log("connected to MongoDB successfully"))
    .catch((e) => console.log(e));
};

export default connectDB;