import { useState } from "react";
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  Navigate,
  useNavigate
} from "react-router-dom";

import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import Grocery from "./Grocery";
import AboutUs from "./AboutUs";
import Bar from "./Bar";
import Cart from "./Cart";
import Auth from "./Auth";
import Orders from "./Orders";

import "./styles/shared.css";
import "./App.css";

function AppContent() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("loggedInUser")) || null;
  });

  const [showAccount, setShowAccount] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartItems = useSelector((state) =>
    state.cart.reduce((total, item) => total + item.quantity, 0)
  );

  const handleLogin = (user) => {
    localStorage.setItem("loggedInUser", JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setCurrentUser(null);
    setShowAccount(false);
    setMobileMenuOpen(false);
    navigate("/home");
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setShowAccount(false);
  };

  return (
    <>
      <header className="main-header">
        <ToastContainer
          position="top-right"
          autoClose={2500}
          theme="colored"
        />

        <Link to="/home" className="brand-logo" onClick={closeMenus}>
          <span className="brand-icon">♧</span>
          <span>
            RATTAIAH
            <small>MART</small>
          </span>
        </Link>

        <nav
          className={`main-navigation ${mobileMenuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <NavLink to="/home" onClick={closeMenus}>
            Home
          </NavLink>
          <NavLink to="/veg" onClick={closeMenus}>
            Veg
          </NavLink>
          <NavLink to="/nonveg" onClick={closeMenus}>
            NonVeg
          </NavLink>
          <NavLink to="/bar" onClick={closeMenus}>
            Bar
          </NavLink>
          <NavLink to="/grocery" onClick={closeMenus}>
            Grocery
          </NavLink>
          <NavLink to="/aboutus" onClick={closeMenus}>
            About Us
          </NavLink>
          <NavLink to="/orders" onClick={closeMenus}>
            My Orders
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="nav-cart-pill" onClick={closeMenus}>
            <span aria-hidden="true">🛒</span>
            <span>Cart ({totalCartItems})</span>
          </Link>

          {currentUser ? (
            <div className="account-menu">
              <button
                type="button"
                className="account-button"
                onClick={() => setShowAccount(!showAccount)}
              >
                Welcome, {currentUser.name} ▾
              </button>

              {showAccount && (
                <div className="account-dropdown">
                  <p>{currentUser.email}</p>
                  <button type="button" onClick={handleLogout}>
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              className="login-button"
              onClick={() => {
                closeMenus();
                navigate("/login");
              }}
            >
              Log In
            </button>
          )}

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/bar" element={<Bar />} />
          <Route path="/grocery" element={<Grocery />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />

          <Route path="/login" element={<Auth onLogin={handleLogin} />} />
          <Route path="/register" element={<Navigate to="/login" replace />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
