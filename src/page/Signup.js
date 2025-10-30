import { useState } from "react";
import { Link } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa"; 
import "../App.css";

function Signup() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);   
  const [showConfirm, setShowConfirm] = useState(false);      

  const handleSubmit = (e) => {
    e.preventDefault();
    let tempErrors = {};

    if (!fullname.trim()) tempErrors.fullname = "*Please fill up your full name";
    if (!email.trim()) tempErrors.email = "*Please fill up your email";

    if (!password.trim()) {
      tempErrors.password = "*Please fill up your password";
    } else if (password.length < 8) {
      tempErrors.password = "*Password must be at least 8 characters";
    }

    if (!confirm.trim()) {
      tempErrors.confirm = "*Please confirm your password";
    } else if (password && confirm && password !== confirm) {
      tempErrors.confirm = "*Passwords do not match";
    }

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length === 0) {
      alert("Signup successful!");
      setFullname("");
      setEmail("");
      setPassword("");
      setConfirm("");
      setErrors({});
    }
  };

  // Name change
  const handleFullnameChange = (e) => {
    const value = e.target.value;
    setFullname(value);
    if (value.trim()) {
      setErrors((prev) => {
        const { fullname, ...rest } = prev;
        return rest;
      });
    }
  };

  // Email change
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (value.trim()) {
      setErrors((prev) => {
        const { email, ...rest } = prev;
        return rest;
      });
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (value.length >= 8) {
      setErrors((prev) => {
        const { password, ...rest } = prev;
        return rest;
      });
    } else if (value && value.length < 8) {
      setErrors((prev) => ({
        ...prev,
        password: "*Password must be at least 8 characters",
      }));
    }
  };

  
  const handleConfirmChange = (e) => {
    const value = e.target.value;
    setConfirm(value);
    if (value && value === password) {
      setErrors((prev) => {
        const { confirm, ...rest } = prev;
        return rest;
      });
    } else if (value && password && value !== password) {
      setErrors((prev) => ({
        ...prev,
        confirm: "*Passwords do not match",
      }));
    }
  };

  return (
      
    <div className="container">
      <div className="login-box">
        
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
          <label className="lable-name-fn">Full Name</label>
          <input
          
            type="text"
        value={fullname}
            onChange={handleFullnameChange}
            className={errors.fullname ? "input-error" : ""}
          />
          {errors.fullname && <div className="error-text">{errors.fullname}</div>}
          </div>
      <label className="lable-name-email">Email</label>
          <input
            type="email"
  value={email}
            onChange={handleEmailChange}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && <div className="error-text">{errors.email}</div>}

          {/* Password field with Eye icon */}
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
              {showPassword ?  <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
          {errors.password && <div className="error-text">{errors.password}</div>}

          <div className="input-group password-wrapper">
              <label className="lable-name">Conform Password</label>
            <input
              type={showConfirm ? "text" : "password"}
          
              value={confirm}
              onChange={handleConfirmChange}
              className={errors.confirm ? "input-error" : ""}
            />
            <span
              className="toggle-password"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <FaEye /> : <FaEyeSlash />}
            </span>
          </div>
          {errors.confirm && <div className="error-text">{errors.confirm}</div>}

          <div className="signup-btn">
            <button type="submit">Sign Up</button>
          </div>
        </form>

        <p>
          Already have an account?{" "}
          <Link to="/" className="link">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
