import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./page/Login";
import Signup from "./page/Signup";
import Layout from "./page/Layout";
import Dashboard from "./page/menu.js/Dashboard";
import Home from "./page/menu.js/Home";
import Service from "./page/menu.js/Services/Service";
import Contact from "./page/menu.js/Contact";
import Client from "./page/Clients/Client";
import EditClient from "./page/Clients/EditClient";
import AddClient from "./page/Clients/AddClient";
import AddServices from "./page/menu.js/Services/AddService";
import EditService from "./page/menu.js/Services/EditService";
import Employee from "./page/Employee/Employee";
import EmployeeDetails from "./page/Employee/EmployeeDetails";

function App() {
  return (
    <Router>
      <Routes>
        {/* Auth */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Main Pages */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/home" element={<Home />} />
        <Route path="/services" element={<Service />} />
        <Route path="/contact" element={<Contact />} />

        {/* Clients */}
        <Route path="/client" element={<Client />} />
        <Route path="/add-client" element={<AddClient />} />
        <Route path="/edit-client/:id" element={<EditClient />} />

        {/* Services */}
        <Route path="/add-service" element={<AddServices />} />
        <Route path="/edit-service/:id" element={<EditService />} />

        {/* Employees */}
        <Route path="/employee" element={<Employee />} />
        <Route path="/employee/add" element={<EmployeeDetails />} />
        <Route path="/employee/:id" element={<EmployeeDetails />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/employee" />} />

        
      </Routes>
    </Router>
  );
}

export default App;
