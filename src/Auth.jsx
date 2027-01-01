import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import SiteFooter from "./components/SiteFooter.jsx";
import "./Auth.css";

function Auth({ onLogin }) {
  const [activeTab, setActiveTab] = useState("signin");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  // SIGN UP
  const handleSignUp = (userdata) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.some(
      (user) => user.email.toLowerCase() === userdata.email.toLowerCase()
    );

    if (exists) {
      alert("Email is already registered!");
      return;
    }

    users.push(userdata);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created successfully! Please Sign In.");

    reset();
    setActiveTab("signin");
  };

  // SIGN IN
  const handleSignIn = (data) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (item) =>
        item.email.toLowerCase() === data.email.toLowerCase() &&
        item.password === data.password
    );

    if (!user) {
      alert("Invalid email or password!");
      return;
    }

    onLogin(user);
    alert("Login successful!");
    reset();
    navigate("/home");
  };

  return (
    <div className="rm-page auth-page">
      <div className="auth-shell">
        <div className="auth-visual">
          <img
            src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200"
            alt="Rattaiah Mart fresh market"
          />
          <div className="auth-visual-overlay" />
          <div className="auth-visual-copy">
            <p className="rm-eyebrow">RATTAIAH MART</p>
            <h2 className="rm-serif">
              Fresh Choices. <span>Better Living.</span>
            </h2>
            <p>
              Sign in to manage your basket, track recent orders, and enjoy
              curated produce, kitchen specials, and cellar picks.
            </p>
          </div>
        </div>

        <div className="auth-card">
          <p className="rm-eyebrow">ACCOUNT ACCESS</p>
          <h1 className="rm-serif">Welcome Back</h1>

          <div className="auth-tabs">
            <button
              type="button"
              className={activeTab === "signin" ? "active" : ""}
              onClick={() => {
                setActiveTab("signin");
                reset();
              }}
            >
              Sign In
            </button>

            <button
              type="button"
              className={activeTab === "signup" ? "active" : ""}
              onClick={() => {
                setActiveTab("signup");
                reset();
              }}
            >
              Sign Up
            </button>
          </div>

          {activeTab === "signin" ? (
            <form onSubmit={handleSubmit(handleSignIn)} className="auth-form">
              <label>
                <span>Email Address</span>
                <input
                  type="email"
                  placeholder="Enter Email"
                  {...register("email", { required: "Email is required" })}
                />
                {errors.email && <small>{errors.email.message}</small>}
              </label>

              <label>
                <span>Password</span>
                <input
                  type="password"
                  placeholder="Enter Password"
                  {...register("password", {
                    required: "Password is required"
                  })}
                />
                {errors.password && <small>{errors.password.message}</small>}
              </label>

              <button type="submit" className="auth-submit">
                Sign In ↗
              </button>

              <p className="auth-switch">
                Don&apos;t have an account?{" "}
                <span onClick={() => setActiveTab("signup")}>Sign Up</span>
              </p>
            </form>
          ) : (
            <form onSubmit={handleSubmit(handleSignUp)} className="auth-form">
              <label>
                <span>Username</span>
                <input
                  type="text"
                  placeholder="Enter Username"
                  {...register("name", { required: "Username is required" })}
                />
                {errors.name && <small>{errors.name.message}</small>}
              </label>

              <label>
                <span>Email Address</span>
                <input
                  type="email"
                  placeholder="Enter Email"
                  {...register("email", { required: "Email is required" })}
                />
                {errors.email && <small>{errors.email.message}</small>}
              </label>

              <label>
                <span>Password</span>
                <input
                  type="password"
                  placeholder="Enter Password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Minimum 6 characters required"
                    }
                  })}
                />
                {errors.password && <small>{errors.password.message}</small>}
              </label>

              <label>
                <span>Phone Number</span>
                <input
                  type="tel"
                  placeholder="Enter 10-digit Phone Number"
                  {...register("phone", {
                    required: "Phone number is required",
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: "Enter valid 10-digit number"
                    }
                  })}
                />
                {errors.phone && <small>{errors.phone.message}</small>}
              </label>

              <button type="submit" className="auth-submit">
                Create Account ↗
              </button>

              <p className="auth-switch">
                Already have an account?{" "}
                <span onClick={() => setActiveTab("signin")}>Sign In</span>
              </p>
            </form>
          )}
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}

export default Auth;
