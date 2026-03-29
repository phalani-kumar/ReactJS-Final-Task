import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart, dispatch } = useContext(CartContext);

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
  });

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order Placed Successfully!");
    dispatch({ type: "CLEAR" });
  };

  return (
    <div className="container">
      <h1>Checkout</h1>
      <h2>Total: ₹{total}</h2>

      <form onSubmit={handleSubmit} className="form">
        <input placeholder="Name" required onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Address" required onChange={(e) => setForm({ ...form, address: e.target.value })} />
        <input placeholder="Phone" required onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}