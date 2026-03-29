import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, dispatch } = useContext(CartContext);

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div className="container">
      <h1>Cart</h1>

      {cart.map((item) => (
        <div key={item.id} className="card cart-card">
          <img src={item.image} className="cart-img" />

          <div>
            <h3>{item.title}</h3>
            <p>₹{item.price} × {item.qty}</p>
            <p>Subtotal: ₹{item.price * item.qty}</p>

            <button onClick={() => dispatch({ type: "DECREASE", id: item.id })}>-</button>
            <span> {item.qty} </span>
            <button onClick={() => dispatch({ type: "INCREASE", id: item.id })}>+</button>

            <br />
            {/* <button onClick={() => dispatch({ type: "REMOVE", id: item.id })}>
              Remove
            </button> */}
          </div>
        </div>
      ))}

      <h2>Total: ₹{total}</h2>

      <Link to="/checkout">
        <button>Checkout</button>
      </Link>
    </div>
  );
}