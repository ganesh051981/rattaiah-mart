import { getAddressFromLocation } from "./LocationService";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";
import { applyCupon, resetCoupon } from "./cuponSlice";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./cartSlice";

import "./Cart.css";

function Cart() {
  const [customerEmail, setCustomerEmail] = useState("");
  const [coupon, setCoupon] = useState("");
  
   // Customer Delivery Details
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  // Get customer's current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        try {
          const data = await getAddressFromLocation(lat, lng);

          setAddress(data.display_name);

          toast.success("Current location fetched successfully!");
        } catch (error) {
          console.error("Location error:", error);
          toast.error("Unable to fetch address.");
        } finally {
          setLoading(false);
        }
      },

      (error) => {
        console.error("GPS error:", error);
        toast.error("Unable to access your current location.");
        setLoading(false);
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // Timer states
  const [offerEndTime, setOfferEndTime] = useState(null);
  const [remainingTime, setRemainingTime] = useState(null);

  // Start the offer only on the first visit
  useEffect(() => {
    const storageKey = "rattaiahMartOfferEndTime";

    let savedEndTime = Number(localStorage.getItem(storageKey));

    if (!savedEndTime || Number.isNaN(savedEndTime)) {
      savedEndTime = Date.now() + 3 * 60 * 60 * 1000;

      localStorage.setItem(storageKey, savedEndTime);
    }

    setOfferEndTime(savedEndTime);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (offerEndTime === null) return;

    const updateTimer = () => {
      const timeLeft = Math.max(0, offerEndTime - Date.now());

      setRemainingTime(timeLeft);

      return timeLeft;
    };

    updateTimer();

    const timerId = setInterval(() => {
      const timeLeft = updateTimer();

      if (timeLeft === 0) {
        clearInterval(timerId);
      }
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, [offerEndTime]);

  // Convert milliseconds into hours, minutes and seconds
  const totalSeconds = Math.floor((remainingTime ?? 0) / 1000);

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const formatTime = (time) => String(time).padStart(2, "0");

  const offerExpired = remainingTime !== null && remainingTime <= 0;

  const cartItems = useSelector((state) => state.cart);

  const {
    code,
    discount,
    applied,
    message
  } = useSelector((globalState) => globalState.cuponDetails);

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

  // Coupon discount calculation
  const couponDiscountAmount = (totalPrice * discount) / 100;

  const amountAfterDiscount = totalPrice - couponDiscountAmount;

  // Tax calculation
  const taxAmount = (amountAfterDiscount * 18) / 100;

  const netAmount = amountAfterDiscount + taxAmount + shippingCharge;

  // UPI payment link
  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    payeeName
  )}&am=${netAmount.toFixed(2)}&cu=INR`;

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
        total: netAmount.toFixed(2),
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

  // SweetAlert notification with butterfly confetti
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

      const butterfly = confetti.shapeFromText({
        text: "🦋",
        scalar: 2,
      });

      confetti({
        particleCount: 40,
        spread: 120,
        startVelocity: 35,
        gravity: 0.8,
        ticks: 200,
        shapes: [butterfly],
        scalar: 2,
        origin: { y: 0.6 },
      });

    });
  };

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

      {/* LIMITED TIME OFFER TIMER */}
      <div className="offer-timer">
        <h2>🔥 LIMITED TIME OFFER</h2>

        {offerExpired ? (
          <h3>Sorry! This offer has expired.</h3>
        ) : (
          <>
            <p>Hurry up! Offer ends in:</p>

            <div className="timer-display">
              <div>
                <h2>{formatTime(hours)}</h2>
                <span>Hours</span>
              </div>

              <div>
                <h2>{formatTime(minutes)}</h2>
                <span>Minutes</span>
              </div>

              <div>
                <h2>{formatTime(seconds)}</h2>
                <span>Seconds</span>
              </div>
            </div>
          </>
        )}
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
                dispatch(resetCoupon());
                setCoupon("");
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
              <span>Subtotal</span>
              <strong>₹{totalPrice.toFixed(2)}</strong>
            </div>

            <div className="billing-info">
              <span>Coupon Discount</span>
              <strong>- ₹{couponDiscountAmount.toFixed(2)}</strong>
            </div>

            <div className="billing-info">
              <span>After Discount</span>
              <strong>₹{amountAfterDiscount.toFixed(2)}</strong>
            </div>

            <div className="billing-info">
              <span>Taxes (18%)</span>
              <strong>₹{taxAmount.toFixed(2)}</strong>
            </div>

            <div className="billing-info">
              <span>Shipping Charge</span>
              <strong>₹{shippingCharge.toFixed(2)}</strong>
            </div>

            <div className="billing-total">
              <span>Grand Total</span>
              <strong>₹{netAmount.toFixed(2)}</strong>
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


{/* Customer Delivery Details */}
<div className="delivery-details">

  <h2>Customer Delivery Details</h2>

  <div>
    <label>Customer Name</label>

    <input
      type="text"
      placeholder="Enter your full name"
      value={customerName}
      onChange={(e) => setCustomerName(e.target.value)}
    />
  </div>

  <br />

  <div>
    <label>Mobile Number</label>

    <input
      type="tel"
      placeholder="Enter 10 digit mobile number"
      value={mobile}
      maxLength="10"
      onChange={(e) => setMobile(e.target.value)}
    />
  </div>

  <br />

  <div>
    <label>Delivery Address</label>

    <textarea
      rows="4"
      placeholder="Enter your complete delivery address"
      value={address}
      onChange={(e) => setAddress(e.target.value)}
    />
  </div>

  <br />

  <button
    onClick={getCurrentLocation}
    disabled={loading}
  >
    {loading ? "Fetching Location..." : "📍 Get Current Location"}
  </button>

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
                    Scan UPI QR to Pay ₹{netAmount.toFixed(2)}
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

              {/* Coupon Section */}
              <div className="coupon-section">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                />

                <button
                  onClick={() => dispatch(applyCupon(coupon))}
                >
                  Apply Coupon
                </button>

                {message && (
                  <h4 style={{ color: applied ? "green" : "red" }}>
                    {message}
                  </h4>
                )}

                {applied && (
                  <div>
                    <h3>Coupon Code: {code}</h3>
                    <h3>Coupon Discount: {discount}%</h3>
                    <h3>
                      Coupon Discount Amount: ₹
                      {couponDiscountAmount.toFixed(2)}
                    </h3>

                    <button
                      onClick={() => {
                        dispatch(resetCoupon());
                        setCoupon("");
                      }}
                    >
                      Remove Coupon
                    </button>
                  </div>
                )}
              </div>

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