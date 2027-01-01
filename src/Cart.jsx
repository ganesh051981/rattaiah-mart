import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";
import { toast } from "react-toastify";

import { getAddressFromLocation } from "./LocationService";
import { addOrder } from "./OrdersSlice";
import { applyCupon, resetCoupon } from "./cuponSlice";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "./cartSlice";
import SiteFooter from "./components/SiteFooter.jsx";
import "./Cart.css";

function Cart() {
  const [customerEmail, setCustomerEmail] = useState("");
  const [coupon, setCoupon] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [showQR, setShowQR] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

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
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  // 3-hour promotional countdown
  const [remainingTime, setRemainingTime] = useState(3 * 60 * 60 * 1000);

  useEffect(() => {
    const timerId = setInterval(() => {
      setRemainingTime((prev) => Math.max(prev - 1000, 0));
    }, 1000);
    return () => clearInterval(timerId);
  }, []);

  const totalSeconds = Math.floor(remainingTime / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const formatTime = (t) => String(t).padStart(2, "0");
  const offerExpired = remainingTime <= 0;

  const cartItems = useSelector((state) => state.cart);
  const { code, discount, applied, message } = useSelector(
    (globalState) => globalState.cuponDetails
  );

  const upiId = "chvvsriganesh@okhdfcbank";
  const payeeName = "Rattaiah Mart";

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingCharge = 50;
  const couponDiscountAmount = (totalPrice * discount) / 100;
  const amountAfterDiscount = totalPrice - couponDiscountAmount;
  const taxAmount = (amountAfterDiscount * 18) / 100;
  const netAmount = amountAfterDiscount + taxAmount + shippingCharge;

  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    payeeName
  )}&am=${netAmount.toFixed(2)}&cu=INR`;

  const notification = () => {
    Swal.fire({
      icon: "success",
      title: "✅ Order Placed!",
      text: "Your order has been placed successfully.",
      showConfirmButton: true,
      confirmButtonText: "Track Order",
      confirmButtonColor: "#153a2d",
      showCancelButton: true,
      cancelButtonText: "Close",
      cancelButtonColor: "#c18a56",
      timer: 5000,
      timerProgressBar: true
    }).then(() => {
      const butterfly = confetti.shapeFromText({ text: "🦋", scalar: 2 });
      confetti({
        particleCount: 40,
        spread: 120,
        startVelocity: 35,
        gravity: 0.8,
        ticks: 200,
        shapes: [butterfly],
        scalar: 2,
        origin: { y: 0.6 }
      });
    });
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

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
        units: item.quantity
      })),
      cost: {
        shipping: shippingCharge.toFixed(2),
        tax: taxAmount.toFixed(2),
        total: netAmount.toFixed(2)
      },
      email: customerEmail.trim()
    };

    emailjs
      .send(
        "service_4owauhp",
        "template_4xxuibr",
        templateParams,
        "41MO3EWUXemQcZco5"
      )
      .then(() => {
        const purchaseDetails = {
          orderId,
          date: new Date().toLocaleString(),
          customerName,
          customerEmail: customerEmail.trim(),
          mobile,
          address,
          items: [...cartItems],
          totalPrice: netAmount
        };

        dispatch(addOrder(purchaseDetails));
        dispatch(clearCart());
        dispatch(resetCoupon());
        setCoupon("");
        setShowQR(false);
        notification();
        navigate("/orders");
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        alert("❌ Email sending failed!");
      });
  };

  return (
    <div className="rm-page cart-page">
      <div className="rm-container cart-shell">
        {/* Header */}
        <header className="cart-top">
          <div>
            <p className="rm-eyebrow">YOUR SELECTION</p>
            <h1 className="rm-serif">Shopping Cart</h1>
            <p className="cart-count-text">{totalItems} items in your bag</p>
          </div>

          <Link to="/veg" className="rm-btn-forest">
            CONTINUE SHOPPING ↗
          </Link>
        </header>

        {/* Promotional Countdown */}
        <section className="cart-timer-card" aria-label="Limited time offer">
          <div className="cart-timer-copy">
            <span className="rm-eyebrow">LIMITED TIME OFFER</span>
            {offerExpired ? (
              <h2 className="rm-serif">Sorry! This offer has expired.</h2>
            ) : (
              <h2 className="rm-serif">Hurry up! Offer ends in:</h2>
            )}
          </div>

          {!offerExpired && (
            <div className="cart-timer-boxes">
              <div className="cart-tbox">
                <strong>{formatTime(hours)}</strong>
                <span>Hours</span>
              </div>
              <div className="cart-tbox">
                <strong>{formatTime(minutes)}</strong>
                <span>Minutes</span>
              </div>
              <div className="cart-tbox">
                <strong>{formatTime(seconds)}</strong>
                <span>Seconds</span>
              </div>
            </div>
          )}
        </section>

        {cartItems.length === 0 ? (
          <div className="cart-empty-card">
            <h2 className="rm-serif">Your cart is empty</h2>
            <p>Discover something fresh for your table.</p>
            <Link to="/veg" className="rm-btn-gold">
              EXPLORE PRODUCTS ↗
            </Link>
          </div>
        ) : (
          <div className="cart-grid">
            {/* Left: Items */}
            <div className="cart-items-col">
              {cartItems.map((item) => (
                <div className="cart-row-card" key={item.name}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-row-info">
                    <h3>{item.name}</h3>
                    <p>₹{item.price} / item</p>

                    <div className="cart-stepper">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        onClick={() => dispatch(decreaseQuantity(item.name))}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        onClick={() => dispatch(increaseQuantity(item.name))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-row-end">
                    <strong>₹{(item.price * item.quantity).toFixed(2)}</strong>
                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => dispatch(removeFromCart(item.name))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="cart-clear-btn"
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

            {/* Right: Billing & Checkout */}
            <aside className="cart-summary-col">
              <div className="cart-panel">
                <p className="rm-eyebrow">ORDER OVERVIEW</p>
                <h2 className="rm-serif">Billing Details</h2>

                <div className="cart-line-items">
                  {cartItems.map((item) => (
                    <div className="cart-line-row" key={item.name}>
                      <div>
                        <p>{item.name}</p>
                        <small>
                          {item.quantity} × ₹{item.price}
                        </small>
                      </div>
                      <strong>₹{item.price * item.quantity}</strong>
                    </div>
                  ))}
                </div>

                <div className="cart-totals">
                  <div>
                    <span>Total quantity</span>
                    <strong>{totalItems}</strong>
                  </div>
                  <div>
                    <span>Subtotal</span>
                    <strong>₹{totalPrice.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span>Coupon Discount</span>
                    <strong>− ₹{couponDiscountAmount.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span>After Discount</span>
                    <strong>₹{amountAfterDiscount.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span>Taxes (18%)</span>
                    <strong>₹{taxAmount.toFixed(2)}</strong>
                  </div>
                  <div>
                    <span>Shipping Charge</span>
                    <strong>₹{shippingCharge.toFixed(2)}</strong>
                  </div>
                  <div className="cart-grand-total">
                    <span>Grand Total</span>
                    <strong>₹{netAmount.toFixed(2)}</strong>
                  </div>
                </div>

                {/* Coupon */}
                <div className="cart-subbox">
                  <h3>Apply Coupon</h3>
                  <div className="cart-coupon-row">
                    <input
                      type="text"
                      placeholder="Enter coupon code"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                    />
                    <button
                      type="button"
                      className="rm-btn-forest"
                      onClick={() => dispatch(applyCupon(coupon))}
                    >
                      Apply
                    </button>
                  </div>

                  {message && (
                    <p
                      className={`cart-coupon-msg ${
                        applied ? "is-ok" : "is-err"
                      }`}
                    >
                      {message}
                    </p>
                  )}

                  {applied && (
                    <div className="cart-coupon-applied">
                      <div>
                        <strong>
                          {code} ({discount}% OFF)
                        </strong>
                        <span>
                          Saved ₹{couponDiscountAmount.toFixed(2)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          dispatch(resetCoupon());
                          setCoupon("");
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>

                {/* Customer Details */}
                <div className="cart-subbox">
                  <h3>Delivery &amp; Confirmation Details</h3>

                  <label className="cart-field">
                    <span>Email for Order Confirmation *</span>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>

                  <label className="cart-field">
                    <span>Customer Name</span>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your full name"
                    />
                  </label>

                  <label className="cart-field">
                    <span>Mobile Number</span>
                    <input
                      type="tel"
                      maxLength="10"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="10-digit mobile number"
                    />
                  </label>

                  <label className="cart-field">
                    <span>Delivery Address</span>
                    <textarea
                      rows="3"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter complete delivery address"
                    />
                  </label>

                  <button
                    type="button"
                    className="cart-gps-btn"
                    onClick={getCurrentLocation}
                    disabled={loading}
                  >
                    {loading ? "Fetching Location..." : "📍 Use Current Location"}
                  </button>
                </div>

                {/* UPI QR */}
                <div className="cart-subbox">
                  <h3>Pay Using UPI QR</h3>
                  <button
                    type="button"
                    className="cart-qr-toggle"
                    onClick={() => setShowQR(!showQR)}
                  >
                    {showQR ? "HIDE UPI QR CODE" : "SHOW UPI QR CODE"}
                  </button>

                  {showQR && (
                    <div className="cart-qr-box">
                      <p>Scan to pay ₹{netAmount.toFixed(2)}</p>
                      <div className="cart-qr-frame">
                        <QRCode value={upiLink} size={172} />
                      </div>
                      <small>UPI ID: {upiId}</small>
                      <small>
                        Scan using your UPI app. Payment is completed externally
                        in your UPI application.
                      </small>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="cart-checkout-btn"
                  onClick={handleCheckout}
                >
                  ✅ Checkout &amp; Send Confirmation Email
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}

export default Cart;
