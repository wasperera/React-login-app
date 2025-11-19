import { useState } from "react";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const validateForm = () => {
    let valid = true;
    let tempErrors = { email: "", password: "" };

    // Email validation
    if (!email) {
      tempErrors.email = "Email is required";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Enter a valid email";
      valid = false;
    }

    // Password validation
    if (!password) {
      tempErrors.password = "Password is required";
      valid = false;
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
      valid = false;
    }

    setErrors(tempErrors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      alert("Login Successful!");
    }
  };

  return (
    <div className="login-container">
      <div className="glass-card">
        <h2>Welcome Back!</h2>

        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <label>Email</label>
          <input
            type="text"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          {/* Password Input */}
          <label>Password</label>
          <div className="password-container">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              className="toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="or-text">or Login with</p>

        <div className="social-icons">
          <img src="https://img.icons8.com/color/48/google-logo.png" />
          <img src="https://img.icons8.com/color/48/facebook.png" />
          <img src="https://img.icons8.com/color/48/twitter--v1.png" />
        </div>
      </div>
    </div>
  );
}

export default Login;
