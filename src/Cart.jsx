import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./cartSlice";

import "./Cart.css";

function Cart() {
  const [customerEmail, setCustomerEmail] = useState("");
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [showQR, setShowQR] = useState(false);

  const upiId = "chvvsriganesh@okhdfcbank";
  const payeeName = "Rattaiah Mart";

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingCharge = 50;
  const taxAmount = 100;

  const totalAmount = totalPrice + shippingCharge + taxAmount;

  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    payeeName
  )}&am=${totalAmount.toFixed(2)}&cu=INR`;

  const handleCheckout = () => {

    // Check whether cart is empty
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    // Validate email
    if (
      !customerEmail.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)
    ) {
      alert("Please enter a valid email address!");
      return;
    }

    const orderId = "RM-" + Date.now();

    const templateParams = {
      order_id: orderId,

      orders: cartItems.map((item) => ({
        name: item.name,
        price: (item.price * item.quantity).toFixed(2),
        units: item.quantity,
      })),

      cost: {
        shipping: shippingCharge.toFixed(2),
        tax: taxAmount.toFixed(2),
        total: totalAmount.toFixed(2),
      },

      email: customerEmail.trim(),
    };

    // EmailJS using then() and catch()
    emailjs
      .send(
        "service_4owauhp",
        "template_4xxuibr",
        templateParams,
        "41MO3EWUXemQcZco5"
      )
      .then(() => {
        notification();
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        alert("❌ Email sending failed!");
      });
  };

  // SweetAlert notification
  const notification = () => {
    Swal.fire({
      icon: "success",
      title: "✅ Order Placed!",
      text: "Your order has been placed successfully.",
      showConfirmButton: true,
      confirmButtonText: "Track Order",
      confirmButtonColor: "#2563eb",
      showCancelButton: true,
      cancelButtonText: "Close",
      cancelButtonColor: "#ef4444",
      timer: 5000,
      timerProgressBar: true,
    }).then(() => {
	  confetti({
		particleCount: 3000,
		spread: 120,
	  });
  });}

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

            <div className="billing-info">
              <span>Shipping Charge</span>
              <strong>₹{shippingCharge.toFixed(2)}</strong>
            </div>

            <div className="billing-info">
              <span>Taxes</span>
              <strong>₹{taxAmount.toFixed(2)}</strong>
            </div>

            <div className="billing-total">
              <span>Grand Total</span>
              <strong>₹{totalAmount.toFixed(2)}</strong>
            </div>

            <p className="billing-note">
              Prices are calculated based on your selected quantities.
            </p>

            {/* Customer Email */}
            <div className="customer-email">
              <label>
                📧 Enter your Gmail to receive order confirmation
              </label>

              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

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
                    Scan UPI QR to Pay ₹{totalAmount.toFixed(2)}
                  </h4>

                  <div className="upi-qr">
                    <QRCode value={upiLink} size={180} />
                  </div>

                  <p>UPI ID: {upiId}</p>

                  <small>
                    Scan using your UPI payment application.
                  </small>
                </div>
              )}

              <button
                className="checkout-button"
                onClick={handleCheckout}
              >
                ✅ Checkout & Send Email
              </button>
            </div>

          </aside>
        </div>
      )}
    </div>
  );
}

export default Cart;
