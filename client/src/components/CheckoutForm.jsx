import { useState } from "react";
import { API, formatPrice } from "../api";

function CheckoutForm({ cart, total, onBack, onSuccess }) {
  const [form, setForm] = useState({ customerName: "", phone: "", address: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setError("");

    const order = {
      ...form,
      items: cart.map((item) => ({ food: item.food._id, quantity: item.quantity })),
    };

    try {
      const res = await fetch(`${API}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message);
      } else {
        onSuccess(data);
      }
    } catch {
      setError("Could not reach the server. Is it running?");
    }
    setSending(false);
  }

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <h2>Checkout</h2>
      <label>
        Your name
        <input name="customerName" value={form.customerName} onChange={handleChange} />
      </label>
      <label>
        Phone number
        <input name="phone" value={form.phone} onChange={handleChange} />
      </label>
      <label>
        Delivery address
        <input name="address" value={form.address} onChange={handleChange} />
      </label>
      {error && <p className="error">{error}</p>}
      <button className="btn wide" disabled={sending}>
        {sending ? "Sending..." : `Place order · ${formatPrice(total)}`}
      </button>
      <button type="button" className="link" onClick={onBack}>
        ← Back to cart
      </button>
    </form>
  );
}

export default CheckoutForm;