import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import SiteFooter from "./components/SiteFooter.jsx";
import "./Orders.css";

function Orders() {
  const orders = useSelector((state) => state.orders);

  return (
    <div className="rm-page orders-page">
      <div className="rm-container orders-shell">
        <header className="orders-top">
          <div>
            <p className="rm-eyebrow">YOUR PURCHASE HISTORY</p>
            <h1 className="rm-serif">My Orders</h1>
            <p className="orders-sub">
              View your recent purchases from Rattaiah Mart.
            </p>
          </div>
          <Link to="/veg" className="rm-btn-forest">
            CONTINUE SHOPPING ↗
          </Link>
        </header>

        {orders.length === 0 ? (
          <div className="orders-empty-card">
            <h2 className="rm-serif">No orders yet!</h2>
            <p>Your placed orders will appear here once you check out.</p>
            <Link to="/veg" className="rm-btn-gold">
              START SHOPPING ↗
            </Link>
          </div>
        ) : (
          <div className="orders-grid">
            {orders.map((order, index) => (
              <article
                className="order-card"
                key={order.orderId || index}
              >
                <div className="order-card-head">
                  <div>
                    <span className="order-label">ORDER ID</span>
                    <h3>{order.orderId}</h3>
                    <p className="order-date">Ordered on: {order.date}</p>
                  </div>
                  <span className="order-badge">Order Placed</span>
                </div>

                {(order.customerName ||
                  order.customerEmail ||
                  order.mobile ||
                  order.address) && (
                  <div className="order-customer">
                    {order.customerName && (
                      <span>
                        <strong>Name:</strong> {order.customerName}
                      </span>
                    )}
                    {order.customerEmail && (
                      <span>
                        <strong>Email:</strong> {order.customerEmail}
                      </span>
                    )}
                    {order.mobile && (
                      <span>
                        <strong>Mobile:</strong> {order.mobile}
                      </span>
                    )}
                    {order.address && (
                      <span>
                        <strong>Address:</strong> {order.address}
                      </span>
                    )}
                  </div>
                )}

                <div className="order-items">
                  <h4>Order Items</h4>
                  {order.items.map((item, itemIndex) => (
                    <div
                      className="order-item-row"
                      key={item.name + itemIndex}
                    >
                      <div>
                        <strong>{item.name}</strong>
                        <span>Quantity: {item.quantity}</span>
                      </div>
                      <strong>
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="order-total-row">
                  <span>Grand Total</span>
                  <strong>₹{order.totalPrice.toFixed(2)}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <SiteFooter />
    </div>
  );
}

export default Orders;
