import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Layout from "../../Layout";
import Load from "../../../components/Load/Load";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import "./Service.css";

const Service = () => {
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  // Load services from localStorage or default
  useEffect(() => {
    const savedServices = JSON.parse(localStorage.getItem("services")) || [
      { id: 1, name: "Web Development" },
      { id: 2, name: "UI/UX Design" },
      { id: 3, name: "App Development" },
    ];
    setServices(savedServices);
  }, []);

  // Loader timeout
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // Save to localStorage
  const updateLocalStorage = (updated) => {
    localStorage.setItem("services", JSON.stringify(updated));
  };

  // ✅ Delete service + Reset IDs
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won’t be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#38ce3c",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        // पहले delete करें
        const updated = services.filter((s) => s.id !== id);

        // 🔢 अब IDs को दोबारा से assign करें (1 से शुरू)
        const reindexed = updated.map((s, index) => ({
          ...s,
          id: index + 1,
        }));

        setServices(reindexed);
        updateLocalStorage(reindexed);

        Swal.fire("Deleted!", "Service has been deleted.", "success");
      }
    });
  };

  // Edit service (redirect to EditService.js)
  const handleEdit = (service) => {
    localStorage.setItem("editService", JSON.stringify(service));
    navigate(`/edit-service/${service.id}`);
  };

  return (
    <>
      <Layout />
      {loading ? (
        <Load />
      ) : (
        <div className="service-page">
          <div className="service-header">
            <h2>Our Services</h2>
            <Link to="/add-service" className="add-btn">
              Add Service
            </Link>
          </div>

          <table className="service-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Service Name</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <td>{service.id}</td>
                  <td>{service.name}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(service)}
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(service.id)}
                    >
                      <MdDelete />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default Service;
