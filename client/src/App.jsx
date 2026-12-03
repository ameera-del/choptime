import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import CategoryFilter from "./components/CategoryFilter";
import FoodCard from "./components/FoodCard";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";
import { API, formatPrice } from "./api";

const categories = ["All", "Rice", "Soups", "Grill", "Snacks", "Drinks"];

function App() {
  const [foods, setFoods] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cart, setCart] = useState([]);
  const [checkingOut, setCheckingOut] = useState(false);
  const [receipt, setReceipt] = useState(null);

  // Load the menu from our server whenever the category changes
  useEffect(() => {
    const url = category === "All" ? `${API}/foods` : `${API}/foods?category=${category}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setError("");
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load the menu. Is the server running?");
        setLoading(false);
      });
  }, [category]);

  function chooseCategory(name) {
    setCategory(name);
    setLoading(true);
  }

  function addToCart(food) {
    const found = cart.find((item) => item.food._id === food._id);
    if (found) {
      setCart(
        cart.map((item) =>
          item.food._id === food._id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { food: food, quantity: 1 }]);
    }
  }

  function changeQuantity(foodId, change) {
    const updated = cart.map((item) =>
      item.food._id === foodId ? { ...item, quantity: item.quantity + change } : item
    );
    setCart(updated.filter((item) => item.quantity > 0));
  }

  function handleOrderSuccess(order) {
    setReceipt(order);
    setCart([]);
    setCheckingOut(false);
  }

  const total = cart.reduce((sum, item) => sum + item.food.price * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  let sidePanel;
  if (receipt) {
    sidePanel = (
      <div className="panel receipt">
        <h2>Order received ✅</h2>
        <p>
          Thank you, <strong>{receipt.customerName}</strong>! Your food is on the way.
        </p>
        <p className="muted">Order number: {receipt._id}</p>
        <p>
          Total paid: <strong>{formatPrice(receipt.total)}</strong>
        </p>
        <button className="btn wide" onClick={() => setReceipt(null)}>
          Order again
        </button>
      </div>
    );
  } else if (checkingOut) {
    sidePanel = (
      <CheckoutForm
        cart={cart}
        total={total}
        onBack={() => setCheckingOut(false)}
        onSuccess={handleOrderSuccess}
      />
    );
  } else {
    sidePanel = (
      <Cart
        cart={cart}
        total={total}
        onChange={changeQuantity}
        onCheckout={() => setCheckingOut(true)}
      />
    );
  }

  return (
    <div>
      <Navbar itemCount={itemCount} total={total} />
      <main className="layout">
        <section>
          <CategoryFilter categories={categories} selected={category} onSelect={chooseCategory} />
          {loading && <p className="muted">Loading menu...</p>}
          {error && <p className="error">{error}</p>}
          <div className="menu-grid">
            {foods.map((food) => (
              <FoodCard key={food._id} food={food} onAdd={addToCart} />
            ))}
          </div>
        </section>
        <aside>{sidePanel}</aside>
      </main>
    </div>
  );
}

export default App;