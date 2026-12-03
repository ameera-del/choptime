import { formatPrice } from "../api";

function Cart({ cart, total, onChange, onCheckout }) {
  if (cart.length === 0) {
    return (
      <div className="panel">
        <h2>Your cart</h2>
        <p className="muted">Your cart is empty. Tap Add on any food.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <h2>Your cart</h2>
      {cart.map((item) => (
        <div className="cart-row" key={item.food._id}>
          <span>
            {item.food.emoji} {item.food.name}
          </span>
          <div className="qty">
            <button onClick={() => onChange(item.food._id, -1)}>−</button>
            <span>{item.quantity}</span>
            <button onClick={() => onChange(item.food._id, 1)}>+</button>
          </div>
          <span>{formatPrice(item.food.price * item.quantity)}</span>
        </div>
      ))}
      <div className="total-row">
        <span>Total</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      <button className="btn wide" onClick={onCheckout}>
        Checkout
      </button>
    </div>
  );
}

export default Cart;