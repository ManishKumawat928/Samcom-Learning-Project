import mongoose from "mongoose";
const fileSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true,
    },
    originalname: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const files = mongoose.model("File", fileSchema);
export default files;
