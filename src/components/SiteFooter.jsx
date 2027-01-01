import { Link } from "react-router-dom";

function SiteFooter({ legalNote }) {
  return (
    <footer className="rm-footer">
      <div className="rm-footer-grid">
        <div className="rm-footer-brand">
          <h2>RATTAIAH</h2>
          <span>M A R T</span>
          <p>
            Fresh choices. Better living. Your everyday destination for farm
            produce, kitchen specials, and curated beverages.
          </p>
        </div>

        <div className="rm-footer-col">
          <h3>SHOP</h3>
          <Link to="/home">Home</Link>
          <Link to="/veg">Vegetables &amp; Fruits</Link>
          <Link to="/nonveg">Non-Veg Specials</Link>
          <Link to="/bar">Bar Collection</Link>
          <Link to="/grocery">Grocery &amp; Pantry</Link>
        </div>

        <div className="rm-footer-col">
          <h3>ACCOUNT &amp; INFO</h3>
          <Link to="/aboutus">About Us</Link>
          <Link to="/cart">Shopping Cart</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/login">Account</Link>
        </div>

        <div className="rm-footer-col">
          <h3>CONTACT</h3>
          <p>Hyderabad, Telangana</p>
          <p>+91 98765 43210</p>
          <p>info@rattaiahmart.com</p>
        </div>
      </div>

      <div className="rm-footer-bottom">
        <span>© 2026 RATTAIAH MART. ALL RIGHTS RESERVED.</span>
        <span>{legalNote || "CRAFTED WITH CARE."}</span>
      </div>
    </footer>
  );
}

export default SiteFooter;
