import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../Layout";
import "./Service.css";

const AddServices = () => {
  const [serviceName, setServiceName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get old data from localStorage
    const existing = JSON.parse(localStorage.getItem("services")) || [];

    // Create new service
    const newService = {
      id: existing.length + 1,
      name: serviceName,
    };

    // Save to localStorage
    const updatedServices = [...existing, newService];
    localStorage.setItem("services", JSON.stringify(updatedServices));

    // Navigate back to service page
    navigate("/services");
  };

  return (
    <>
      <Layout />
      <div className="add-service-page">
        <h2>Add New Service</h2>

        <form onSubmit={handleSubmit} className="add-service-form">
          <div className="form-group">
            <label>Service Name<span style={{ color: "red" }}>*</span></label>
            <input
              type="text"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              placeholder="Enter service name"
              required
            />
          </div>

          <div className="button-row">
            <button type="submit" className="save-btn">Save</button>
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/services")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddServices;
