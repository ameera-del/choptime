import { formatPrice } from "../api";

function Navbar({ itemCount, total }) {
  return (
    <header className="navbar">
      <h1>🍛 Chop Time</h1>
      <p>
        Cart: {itemCount} {itemCount === 1 ? "item" : "items"} · {formatPrice(total)}
      </p>
    </header>
  );
}

export default Navbar;