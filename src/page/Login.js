import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ useNavigate import
import { FaEye, FaEyeSlash } from "react-icons/fa";   
import "../App.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate(); // ✅ navigate hook

  const handleSubmit = (e) => {
    e.preventDefault();
    let tempErrors = {};

    if (!username.trim()) tempErrors.username = "*Please fill up username";
    if (!password.trim()) tempErrors.password = "*Please fill up password";
    else if (password.length < 8)
      tempErrors.password = "*Password must be at least 8 characters";

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      
      navigate("/dashboard");
    }
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);

    if (value.trim()) {
      setErrors((prev) => {
        const { username, ...rest } = prev;
        return rest;
      });
    } else {
      setErrors((prev) => ({
        ...prev,
        username: "*Please fill up username",
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);

    if (!value.trim()) {
      setErrors((prev) => ({
        ...prev,
        password: "*Please fill up password",
      }));
    } else if (value.length < 8) {
      setErrors((prev) => ({
        ...prev,
        password: "*Password must be at least 8 characters",
      }));
    } else {
      setErrors((prev) => {
        const { password, ...rest } = prev;
        return rest;
      });
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label className="lable-name-user">Username</label>
            <input
              type="text"
              value={username}
              onChange={handleUsernameChange}
              className={errors.username ? "input-error" : ""}
            />
            {errors.username && (
              <p className="error-text">{errors.username}</p>
            )}
          </div>

          <div className="input-group password-wrapper">
            <label className="lable-name">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={handlePasswordChange}
              className={errors.password ? "input-error" : ""}
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEye /> : <FaEyeSlash />}
            </span>
            {errors.password && (
              <p className="error-text">{errors.password}</p>
            )}
          </div>

          <div className="login-btn">
            <button type="submit">Login</button>
          </div>
        </form>

        <p>
          Don’t have an account?{" "}
          <Link to="/signup" className="link">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
