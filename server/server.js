import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import foodRoutes from "./routes/foods.js";
import orderRoutes from "./routes/orders.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Chop Time API is running" });
});

app.use("/api/foods", foodRoutes);
app.use("/api/orders", orderRoutes);

// If anything goes wrong, send a friendly error instead of crashing
app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(500).json({ message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, (error) => {
    if (error) {
      console.log("Could not start the server:", error.message);
      return;
    }
    console.log(`Server running on http://localhost:${PORT}`);
  });
});