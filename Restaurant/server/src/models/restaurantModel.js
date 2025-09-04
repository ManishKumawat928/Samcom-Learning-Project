import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    image: { type: String },
    availability: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const restaurant = mongoose.model("restaurant", restaurantSchema);
export default restaurant;
