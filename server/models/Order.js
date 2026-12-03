import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    items: [
      {
        food: { type: mongoose.Schema.Types.ObjectId, ref: "Food" },
        name: String,
        price: Number,
        quantity: { type: Number, min: 1 },
      },
    ],
    total: { type: Number, required: true },
    status: { type: String, default: "Received" },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);