
import { useForm } from "react-hook-form";
import "./Register.css";

function Register() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const registerLogics = (userdata) => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check whether email already exists
    const userExists = users.some(
      (user) => user.email === userdata.email
    );

    if (userExists) {
      alert("Email is already registered!");
      return;
    }

    users.push(userdata);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");

    reset();
  };

  return (
    <div className="register-page">
      <form
        className="register-form"
        onSubmit={handleSubmit(registerLogics)}
      >
        <h1>Create Account</h1>
        <p>Join Rattaiah Mart today!</p>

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
              message: "Password must contain at least 6 characters"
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
              message: "Enter a valid 10-digit phone number"
            }
          })}
        />
        {errors.phone && <small>{errors.phone.message}</small>}

        <button type="submit">Register</button>

        <button
          type="button"
          className="reset-button"
          onClick={() => reset()}
        >
          Clear Form
        </button>
      </form>
    </div>
  );
}

export default Register;