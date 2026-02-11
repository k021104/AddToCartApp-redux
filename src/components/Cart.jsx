import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";
import "./Cart.css";

export default function Cart() {
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
    );

    return (
        <div className="cart-container">
            <h2>Your Cart</h2>

            {cartItems.length === 0 && <p>Cart is empty</p>}

            {cartItems.map((item) => (
                <div className="cart-card" key={item.id}>
                    <img src={item.image} alt={item.title} />

                    <div className="cart-info">
                        <h4>{item.title}</h4>

                        <p>₹{item.price}</p>

                        <p>Qty: {item.qty}</p>

                        <button onClick={() => dispatch(removeFromCart(item.id))}>
                            Remove
                        </button>
                    </div>
                </div>
            ))}

            {cartItems.length > 0 && (
                <h3 className="total">Total: ₹{total.toFixed(2)}</h3>
            )}
        </div>
    );
}
