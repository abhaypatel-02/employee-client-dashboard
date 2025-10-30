import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Select from "react-select";
import Layout from "../Layout";
import "./Client.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function EditClient() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);

  const [client, setClient] = useState({
    name: "",
    email: "",
    number: "",
    service: [],
    hobby: [],
    status: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  // ✅ Load existing client + services from localStorage
  useEffect(() => {
    const storedClients = JSON.parse(localStorage.getItem("clients")) || [];
    const storedServices = JSON.parse(localStorage.getItem("services")) || [];

    setClients(storedClients);
    setServices(storedServices);

    const found = storedClients.find((c) => c.id === parseInt(id));
    if (found) {
      setClient({
        ...found,
        service: Array.isArray(found.service)
          ? found.service
          : found.service
            ? [found.service]
            : [],
        hobby: Array.isArray(found.hobby)
          ? found.hobby
          : found.hobby
            ? [found.hobby]
            : [],
          birthDate: found.birthDate ? new Date(found.birthDate) : null,
      });
    }
  }, [id]);

  // ✅ Live input handler + max 10 digits for phone
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "number" && value.length > 10) return;
    setClient({ ...client, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };
    const handleDateChange = (date) => {
    setClient({ ...client, birthDate: date });
    if (errors.birthDate) setErrors({ ...errors, birthDate: "" });
  };
  const handleHobbyChange = (selectedOptions) => {
    setClient({
      ...client,
      hobby: selectedOptions ? selectedOptions.map((opt) => opt.value) : [],
    });
    if (errors.hobby) setErrors({ ...errors, hobby: "" });
  };
  const handleServiceChange = (selectedOptions) => {
    setClient({
      ...client,
      service: selectedOptions ? selectedOptions.map((opt) => opt.value) : [],
    });
    if (errors.service) setErrors({ ...errors, service: "" });
  };
  const hobbyOptions = [
    { value: "Reading", label: "Reading" },
    { value: "Traveling", label: "Traveling" },
    { value: "Cooking", label: "Cooking" },
    { value: "Photography", label: "Photography" },
    { value: "Music", label: "Music" },
    { value: "Sports", label: "Sports" },
  ];

  const serviceOptions = services.map((s) => ({
    value: s.name,
    label: s.name,
  }));

  const validate = () => {
    const errs = {};

    if (!client.name || client.name.trim().length < 2) {
      errs.name = "*Name must be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!client.email || !emailRegex.test(client.email)) {
      errs.email = "*Invalid email address";
    }

    if (!client.number) {
      errs.number = "*Phone number is required";
    } else if (!/^\d{10}$/.test(client.number)) {
      errs.number = "*Phone number must be exactly 10 digits";
    } else if (
      clients.some(
        (c) => c.number === client.number && c.id !== parseInt(id)
      )
    ) {
      errs.number = "*Phone number must be unique";
    }

    if (!client.service.length) {
      errs.service = "*Please select at least one service";
    }

    if (!client.hobby.length) {
      errs.hobby = "*Please select at least one hobby";
    }
   
    if (!client.birthDate) {
      errs.birthDate = "*Please select birth date";
    }

    if (!client.status) {
      errs.status = "*Please select a status";
    }

    if (!client.description.trim()) {
      errs.description = "*Please enter a description";
    }

    return errs;
  };

const handleSubmit = (e) => {
  e.preventDefault();
  const errs = validate();
  setErrors(errs);

  if (Object.keys(errs).length === 0) {
    const updatedClients = clients.map((c) =>
      c.id === parseInt(id) ? client : c
    );
    localStorage.setItem("clients", JSON.stringify(updatedClients));

    toast.success("Client updated successfully!");

    setTimeout(() => {
      navigate("/client");
    }, 2000);
  }
};


  const handleCancel = () => {
    navigate("/client");
  };

  return (
    <>
      <Layout />
        <ToastContainer position="top-right" style={{ marginTop: "55px" }} autoClose={1500} />
      <div className="edit-client-page">
        <h2>Edit Client</h2>

        <form onSubmit={handleSubmit} className="edit-form grid-form">
          <div className="form-row">
            <div className="form-group col-md-4">
              <label>Name<span style={{ color: "red" }}>*</span></label>
              <input
                type="text"
                name="name"
                value={client.name}
                onChange={handleChange}
              />
              {errors.name && <p className="error">{errors.name}</p>}
            </div>

            <div className="form-group col-md-4">
              <label>Email<span style={{ color: "red" }}>*</span></label>
              <input
                type="email"
                name="email"
                value={client.email}
                onChange={handleChange}
              />
              {errors.email && <p className="error">{errors.email}</p>}
            </div>

            <div className="form-group col-md-4">
              <label>Mobile Number<span style={{ color: "red" }}>*</span></label>
              <input
                type="text"
                name="number"
                value={client.number}
                onChange={handleChange}
              />
              {errors.number && <p className="error">{errors.number}</p>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group col-md-4">
              <label>Services<span style={{ color: "red" }}>*</span></label>
              <Select
                isMulti
                options={serviceOptions}
                value={serviceOptions.filter((opt) =>
                  client.service.includes(opt.value)
                )}
                onChange={handleServiceChange}
                className="react-select"
                placeholder="Select services..."
              />
              {errors.service && <p className="error">{errors.service}</p>}
            </div>

            <div className="form-group col-md-4">
              <label>Hobbies<span style={{ color: "red" }}>*</span></label>
              <Select
                isMulti
                options={hobbyOptions}
                value={hobbyOptions.filter((opt) =>
                  client.hobby.includes(opt.value)
                )}
                onChange={handleHobbyChange}
                className="react-select"
                placeholder="Select hobbies..."
              />
              {errors.hobby && <p className="error">{errors.hobby}</p>}
            </div>
            {/* ✅ Birth Date Picker (React DatePicker) */}
            <div className="form-group col-md-4">
              <label>Birth Date<span style={{ color: "red" }}>*</span></label>
              <DatePicker
                selected={client.birthDate}
                onChange={handleDateChange}
                dateFormat="dd-MM-yyyy"
                maxDate={new Date()}
                placeholderText="Select birth date"
                className="date-picker"
              />
              {errors.birthDate && <p className="error">{errors.birthDate}</p>}
            </div>
          </div>
          <div className="form-row">
             <div className="form-group col-md-4">
              <label>Status<span style={{ color: "red" }}>*</span></label>
              <div className="status-group">
                <label>
                  <input
                    type="radio"
                    name="status"
                    value="active"
                    checked={client.status === "active"}
                    onChange={handleChange}
                  />{" "}
                  Active
                </label>
                <label>
                  <input
                    type="radio"
                    name="status"
                    value="inactive"
                    checked={client.status === "inactive"}
                    onChange={handleChange}
                  />{" "}
                  Inactive
                </label>
              </div>
              {errors.status && <p className="error">{errors.status}</p>}
            </div>
          </div>
          <div className="form-group col-md-12">
            <label>Description<span style={{ color: "red" }}>*</span></label>
            <textarea
              name="description"
              value={client.description}
              onChange={(e) => {
                if (e.target.value.length <= 500) handleChange(e);
              }}
              placeholder="Write something about the client..."
            ></textarea>
            <p className="char-count">{client.description?.length || 0}/500</p>
            {errors.description && (
              <p className="error">{errors.description}</p>
            )}
          </div>

          <div className="button-row">
            <button type="submit" className="save-btn">
              Update
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default EditClient;
