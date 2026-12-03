import express from "express";
import Food from "../models/Food.js";

const router = express.Router();

// GET /api/foods  or  /api/foods?category=Rice
router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.category) {
    filter.category = req.query.category;
  }
  const foods = await Food.find(filter);
  res.json(foods);
});

// GET /api/foods/:id
router.get("/:id", async (req, res) => {
  const food = await Food.findById(req.params.id);
  if (!food) {
    return res.status(404).json({ message: "Food not found" });
  }
  res.json(food);
});

export default router;