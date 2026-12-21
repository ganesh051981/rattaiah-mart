
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Veg from "./Veg";
import NonVeg from "./NonVeg";
import AboutUs from "./AboutUs";
import Bar from "./Bar";
import Cart from "./Cart";
import Register from "./Register";

import "./App.css";

function App() {
  const totalCartItems = useSelector((state) =>
    state.cart.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <BrowserRouter>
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
          <Link to="/register">Register</Link>
          <Link to="/cart">Cart ({totalCartItems})</Link>
        </div>

        <div className="header-actions">
          <span>✧</span>
          <Link to="/cart">🛒</Link>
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
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;