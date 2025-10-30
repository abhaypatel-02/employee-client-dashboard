import React, { useState } from "react";
import "./Header.css";
import Steller from "../../Assest/Steller.svg";
import profile from "../../Assest/profile.jpg";
import { Link, useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa"; // icons import

function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    // Yahan aap session clear bhi kar sakte ho
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="sv-logo">
        <img src={Steller} alt="logo" />
      </div>

      <div className="profile">
        <div
          className="profile-trigger"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <h2 className="profile-name">Abhay Patel</h2>
          <img className="profile-logo" src={profile} alt="profile" />
        </div>

        {dropdownOpen && (
          <div className="profile-dropdown">
            <Link to="/profile" className="dropdown-item">
              <FaUserCircle className="dropdown-icon" />
              Profile
            </Link>
            <button className="dropdown-item logout" onClick={handleLogout}>
              <FaSignOutAlt className="dropdown-icon" />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
