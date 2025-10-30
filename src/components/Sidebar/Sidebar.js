import { NavLink } from "react-router-dom";
import { MdOutlineLaptopChromebook, MdHome } from "react-icons/md";
import { LuForward } from "react-icons/lu";
import { IoMdContacts } from "react-icons/io";
import { IoMdContact } from "react-icons/io";
import { ImUsers } from "react-icons/im";

import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <ul>
        <li>
          <NavLink
            className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            to="/dashboard"
          >
            <MdOutlineLaptopChromebook className="menu-icon" />
            <span className="menu-title">Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            to="/home"
          >
            <MdHome className="menu-icon" />
            <span className="menu-title">Home</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            to="/client"
          >
            <ImUsers className="menu-icon" />
            <span className="menu-title">Client</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            to="/employee"
          >
            <IoMdContacts className="menu-icon" />
            <span className="menu-title">Employee</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            to="/services"
          >
            <LuForward className="menu-icon" />
            <span className="menu-title">Services</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}
            to="/contact"
          >
            <IoMdContact className="menu-icon" />
            <span className="menu-title">Contact</span>
          </NavLink>
        </li>
      </ul>
    </aside>
  );
}

export default Sidebar;


