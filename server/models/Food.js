import mongoose from "mongoose";

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  price: { type: Number, required: true, min: 0 },
  category: {
    type: String,
    required: true,
    enum: ["Rice", "Soups", "Grill", "Snacks", "Drinks"],
  },
  emoji: { type: String, default: "🍽️" },
});

export default mongoose.model("Food", foodSchema);