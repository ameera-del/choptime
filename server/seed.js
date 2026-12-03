
import "dotenv/config";
import mongoose from "mongoose";
import dns from "dns";
import Food from "./models/Food.js";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const foods = [
  { name: "Jollof Rice", description: "Smoky party jollof with fried plantain", price: 2500, category: "Rice", emoji: "🍛" },
  { name: "Fried Rice", description: "Rice with mixed veg, liver and chicken", price: 2500, category: "Rice", emoji: "🍚" },
  { name: "Ofada Rice & Stew", description: "Local rice with spicy ayamase stew", price: 3200, category: "Rice", emoji: "🍛" },
  { name: "Egusi Soup & Pounded Yam", description: "Melon seed soup with soft pounded yam", price: 3500, category: "Soups", emoji: "🍲" },
  { name: "Efo Riro & Eba", description: "Rich vegetable soup with garri", price: 3000, category: "Soups", emoji: "🥬" },
  { name: "Pepper Soup", description: "Hot goat meat pepper soup", price: 2800, category: "Soups", emoji: "🍜" },
  { name: "Beef Suya", description: "Spicy grilled beef with onions", price: 2000, category: "Grill", emoji: "🍢" },
  { name: "Grilled Chicken", description: "Chicken grilled with pepper sauce", price: 3500, category: "Grill", emoji: "🍗" },
  { name: "Moi Moi", description: "Steamed bean pudding", price: 800, category: "Snacks", emoji: "🥘" },
  { name: "Puff-Puff", description: "Soft fried dough balls (5 pieces)", price: 500, category: "Snacks", emoji: "🍩" },
  { name: "Zobo", description: "Chilled hibiscus drink", price: 600, category: "Drinks", emoji: "🍹" },
  { name: "Chapman", description: "Fruity Nigerian cocktail, no alcohol", price: 1500, category: "Drinks", emoji: "🥤" },
  { name: "Fries", description: "Crispy fries", price: 4500, category: "Snacks", emoji: "🍟" },
  { name: "Burger", description: "Delicious burger with fresh toppings", price: 3500, category: "Fast food", emoji: "🍔" },
  { name: "Shawarma", description: "Wrapped Shawarma with fillings", price: 2800, category: "Fast food", emoji: "🥙" },
  { name: "Indomie", description: "Hot and tasty noodles", price: 2500, category: "Noodles", emoji: "🍜" },
  { name: "Spaghetti", description: "Stir fried pasta", price: 3500, category: "Pasta", emoji: "🍝" }
];

try {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing from .env");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected!");

  const result = await Food.bulkWrite(
    foods.map((food) => ({
      updateOne: {
        filter: { name: food.name },
        update: { $setOnInsert: food },
        upsert: true
      }
    }))
  );

  console.log(`Successfully added ${result.upsertedCount} new foods!`);
  console.log("Existing foods were preserved.");

} catch (error) {
  console.error("Seeding failed:", error.message);
  process.exitCode = 1;

} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
