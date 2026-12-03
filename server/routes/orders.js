import express from "express";
import Food from "../models/Food.js";
import Order from "../models/Order.js";

const router = express.Router();

// POST /api/orders
router.post("/", async (req, res) => {
  const { customerName, phone, address, items } = req.body;

  if (!customerName || !phone || !address) {
    return res.status(400).json({ message: "Please fill in your name, phone and address" });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Your cart is empty" });
  }

  // Look up every food in the database so the prices cannot be faked
  const orderItems = [];
  let total = 0;

  for (const item of items) {
    const food = await Food.findById(item.food);
    if (!food) {
      return res.status(400).json({ message: "One of the foods does not exist" });
    }
    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be 1 or more" });
    }
    orderItems.push({ food: food._id, name: food.name, price: food.price, quantity });
    total += food.price * quantity;
  }

  const order = await Order.create({ customerName, phone, address, items: orderItems, total });
  res.status(201).json(order);
});

// GET /api/orders/:id
router.get("/:id", async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  res.json(order);
});

export default router;