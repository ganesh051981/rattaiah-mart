
import { useState } from "react";
import {
  BrowserRouter,
  Link,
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
import AboutUs from "./AboutUs";
import Bar from "./Bar";
import Cart from "./Cart";
import Auth from "./Auth";

import "./App.css";

function AppContent() {
  const navigate = useNavigate();

  const [currentUser, setCurrentUser] = useState(() => {
    return JSON.parse(localStorage.getItem("loggedInUser")) || null;
  });

  const [showAccount, setShowAccount] = useState(false);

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
    navigate("/home");
  };

  return (
    <>
      <header className="main-header">
        <ToastContainer
          position="top-right"
          autoClose={2500}
          theme="colored"
        />

        <Link to="/home" className="brand-logo">
          <span className="brand-icon">♧</span>
          <span>
            RATTAIAH
            <small>MART</small>
          </span>
        </Link>

        <div className="main-navigation">
          <Link to="/home">Home</Link>
          <Link to="/veg">Veg</Link>
          <Link to="/nonveg">NonVeg</Link>
          <Link to="/bar">Bar</Link>
          <Link to="/aboutus">About Us</Link>
          <Link to="/cart">Cart ({totalCartItems})</Link>
        </div>

        <div className="header-actions">
          <span>✧</span>
          <Link to="/cart">🛒</Link>

          {currentUser ? (
            <div className="account-menu">
              <button
                className="account-button"
                onClick={() => setShowAccount(!showAccount)}
              >
                Welcome, {currentUser.name} ▾
              </button>

              {showAccount && (
                <div className="account-dropdown">
                  <p>{currentUser.email}</p>
                  <button onClick={handleLogout}>
                    Log Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="login-button"
              onClick={() => navigate("/login")}
            >
              Log In
            </button>
          )}
        </div>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<NonVeg />} />
          <Route path="/bar" element={<Bar />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/cart" element={<Cart />} />

          <Route
            path="/login"
            element={<Auth onLogin={handleLogin} />}
          />

          <Route
            path="/register"
            element={<Navigate to="/login" replace />}
          />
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