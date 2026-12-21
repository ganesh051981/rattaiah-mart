
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import QRCode from "react-qr-code";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./cartSlice";

import "./Cart.css";

function Cart() {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [showQR, setShowQR] = useState(false);

  // Replace these with the actual receiver's UPI details
  const upiId = "YOUR_UPI_ID";
  const payeeName = "Rattaiah Mart";

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    payeeName
  )}&am=${totalPrice.toFixed(2)}&cu=INR`;

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div>
          <span>YOUR SELECTION</span>
          <h1>Shopping Cart</h1>
          <p>{totalItems} items in your bag</p>
        </div>

        <Link to="/veg" className="continue-link">
          CONTINUE SHOPPING ↗
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Discover something fresh for your table.</p>
          <Link to="/veg">EXPLORE PRODUCTS ↗</Link>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-list">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.name}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>₹{item.price} / item</p>

                  <div className="cart-controls">
                    <button
                      onClick={() =>
                        dispatch(decreaseQuantity(item.name))
                      }
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(increaseQuantity(item.name))
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-end">
                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>

                  <button
                    className="remove-item"
                    onClick={() =>
                      dispatch(removeFromCart(item.name))
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button
              className="clear-cart"
              onClick={() => {
                dispatch(clearCart());
                setShowQR(false);
              }}
            >
              CLEAR CART
            </button>
          </div>

          <aside className="cart-billing">
            <span className="billing-label">ORDER OVERVIEW</span>
            <h2>Billing Details</h2>

            {cartItems.map((item) => (
              <div className="billing-row" key={item.name}>
                <div>
                  <p>{item.name}</p>
                  <small>
                    {item.quantity} × ₹{item.price}
                  </small>
                </div>

                <strong>
                  ₹{item.price * item.quantity}
                </strong>
              </div>
            ))}

            <div className="billing-info">
              <span>Total quantity</span>
              <strong>{totalItems}</strong>
            </div>

            <div className="billing-total">
              <span>Grand Total</span>
              <strong>₹{totalPrice.toFixed(2)}</strong>
            </div>

            <p className="billing-note">
              Prices are calculated based on your selected quantities.
            </p>

            {/* UPI QR Payment */}
            <div className="upi-payment">
              <h3>Pay Using UPI</h3>

              <button
                className="upi-button"
                onClick={() => setShowQR(!showQR)}
              >
                {showQR ? "HIDE QR CODE" : "SHOW UPI QR CODE"}
              </button>

              {showQR && (
                <div className="upi-qr-section">
                  <h4>
                    Scan UPI QR to Pay ₹{totalPrice.toFixed(2)}
                  </h4>

                  <div className="upi-qr">
                    <QRCode
                      value={upiLink}
                      size={180}
                    />
                  </div>

                  <p>UPI ID: {upiId}</p>
                  <small>
                    Scan using your UPI payment application.
                  </small>
                </div>
              )}
            </div>

          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;