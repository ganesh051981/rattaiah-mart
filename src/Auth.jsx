
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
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
    let users = JSON.parse(localStorage.getItem("users")) || [];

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
    let users = JSON.parse(localStorage.getItem("users")) || [];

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
    <div className="auth-page">
      <div className="auth-card">

        <h1>RATTAIAH MART</h1>
        <p>Welcome! Access your account</p>

        <div className="auth-tabs">
          <button
            className={activeTab === "signin" ? "active" : ""}
            onClick={() => {
              setActiveTab("signin");
              reset();
            }}
          >
            Sign In
          </button>

          <button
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

          <form onSubmit={handleSubmit(handleSignIn)}>
            <h2>Sign In</h2>

            <input
              type="email"
              placeholder="Enter Email"
              {...register("email", {
                required: "Email is required"
              })}
            />
            {errors.email && <small>{errors.email.message}</small>}

            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", {
                required: "Password is required"
              })}
            />
            {errors.password && <small>{errors.password.message}</small>}

            <button type="submit" className="auth-submit">
              Sign In
            </button>

            <p className="auth-switch">
              Don't have an account?
              <span onClick={() => setActiveTab("signup")}>
                Sign Up
              </span>
            </p>
          </form>

        ) : (

          <form onSubmit={handleSubmit(handleSignUp)}>
            <h2>Create Account</h2>

            <input
              type="text"
              placeholder="Enter Username"
              {...register("name", {
                required: "Username is required"
              })}
            />
            {errors.name && <small>{errors.name.message}</small>}

            <input
              type="email"
              placeholder="Enter Email"
              {...register("email", {
                required: "Email is required"
              })}
            />
            {errors.email && <small>{errors.email.message}</small>}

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

            <input
              type="tel"
              placeholder="Enter Phone Number"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter valid 10-digit number"
                }
              })}
            />
            {errors.phone && <small>{errors.phone.message}</small>}

            <button type="submit" className="auth-submit">
              Create Account
            </button>

            <p className="auth-switch">
              Already have an account?
              <span onClick={() => setActiveTab("signin")}>
                Sign In
              </span>
            </p>
          </form>

        )}

      </div>
    </div>
  );
}

export default Auth;