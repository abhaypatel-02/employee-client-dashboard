import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import Layout from "../../Layout";
import "./Service.css";
const EditService = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [serviceName, setServiceName] = useState("");

  useEffect(() => {
    const editData = JSON.parse(localStorage.getItem("editService"));
    if (editData) {
      setServiceName(editData.name);
    }
  }, [id]);

  const handleSave = () => {
    if (!serviceName.trim()) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please enter a service name!",
      });
      return;
    }
    const allServices = JSON.parse(localStorage.getItem("services")) || [];
    const updatedServices = allServices.map((s) =>
      s.id === parseInt(id) ? { ...s, name: serviceName } : s
    );
    
    localStorage.setItem("services", JSON.stringify(updatedServices));
    navigate("/services");
  };

  return (
    <>
      <Layout />
      <div className="add-service-page">
        <h2>Edit Service</h2>
        <div className="add-service-form">
          <div className="form-group">
            <label>Service Name <span style={{ color: "red" }}>*</span></label>
            <input
              type="text"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              placeholder="Enter service name"
            />
          </div>
          <div className="button-row">
            <button className="save-btn" onClick={handleSave}>
              Save
            </button>
            <button
              className="cancel-btn"
              onClick={() => navigate("/services")}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EditService;
