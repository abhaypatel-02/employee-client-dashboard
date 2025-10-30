import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Layout from "../Layout";
import "./Employee.css";

const EmployeeDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [employees, setEmployees] = useState([]);
  const [employee, setEmployee] = useState({
    employeeName: "",
    age: "",
    gender: "",
    department: "",
    jobTitle: "",
    industryName: "",
    salary: "",
    joinDate: "",
    experienceYears: "",
    shiftTime: "",
    contactNo: "",
    city: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("employees")) || [];
    setEmployees(stored);

    if (id) {
      const existing = stored.find((e) => e.id === Number(id));
      if (existing) setEmployee(existing);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };
  const validate = () => {
    const errs = {};
    if (!employee.employeeName.trim()) errs.employeeName = "*Employee name is required";
    if (!employee.age || isNaN(employee.age)) errs.age = "*Enter a valid age";
    if (!employee.gender) errs.gender = "*Select gender";
    if (!employee.department.trim()) errs.department = "*Department is required";
    if (!employee.jobTitle.trim()) errs.jobTitle = "*Job title is required";
    if (!employee.industryName.trim()) errs.industryName = "*Industry name is required";
    if (!employee.salary.trim() || isNaN(employee.salary)) errs.salary = "*Enter a valid salary";
   if (!employee.joinDate) {
  errs.joinDate = "*Join date is required";
} else {
  const selectedDate = new Date(employee.joinDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate > today) {
    errs.joinDate = "*Future date not allowed";
  }
}
    if (!employee.experienceYears.trim()) {
    errs.experienceYears = "*Experience required";
  } else if (isNaN(employee.experienceYears)) {
    errs.experienceYears = "*Experience must be a number";
  }
  const timePattern = /^([0-1]\d|2[0-3]):([0-5]\d)-([0-1]\d|2[0-3]):([0-5]\d)$/;
  if (!employee.shiftTime.trim()) {
    errs.shiftTime = "*Shift time required";
  } else if (!timePattern.test(employee.shiftTime)) {
    errs.shiftTime = "*Enter valid shift time (e.g., 08:00-16:00)";
  }

  // ✅ Phone number validation
  if (!employee.contactNo.trim()) {
    errs.contactNo = "*Contact number required";
  } else if (!/^\d{10}$/.test(employee.contactNo)) {
    errs.contactNo = "*Enter 10-digit contact number";
  } else {
    // ✅ Check unique contact number (for new employees only)
    const duplicate = employees.find(
      (emp) => emp.contactNo === employee.contactNo && emp.id !== Number(id)
    );
    if (duplicate) errs.contactNo = "*This contact number already exists";
  }
    if (!employee.city.trim()) errs.city = "*City is required";
    return errs;
  };
 const handleSubmit = (e) => {
  e.preventDefault();
  const errs = validate();
  setErrors(errs);

  if (Object.keys(errs).length === 0) {
    let updatedEmployees;

    if (id) {
      updatedEmployees = employees.map((emp) =>
        emp.id === Number(id) ? { ...employee, id: Number(id) } : emp
      );
      toast.success("Employee updated successfully!");
    } else {
      const newId = employees.length > 0 ? Math.max(...employees.map((e) => e.id)) + 1 : 101;
      const newEmployee = { id: newId, ...employee };
      updatedEmployees = [...employees, newEmployee];
      toast.success("Employee added successfully!");
    }

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    setTimeout(() => {
      navigate("/employee");
    }, 2000); // same as Toast autoClose time
  }
};

  return (
    <>
      <Layout />
      <ToastContainer position="top-right"  style={{ marginTop: "55px" }} autoClose={1500} />

      <div className="employee-details-page">
        <h2>{id ? "Edit Employee" : "Add Employee"}</h2>
        <form className="employee-form" onSubmit={handleSubmit}>
          {/* Name, Age, Gender */}
          <div className="form-row">
            <div className="form-group">
              <label>Employee Name<span className="Hastage">*</span></label>
              <input
                type="text"
                name="employeeName"
                value={employee.employeeName}
                onChange={handleChange}
              />
              {errors.employeeName && <p className="error">{errors.employeeName}</p>}
            </div>
            <div className="form-group">
              <label>Age<span className="Hastage">*</span></label>
              <input type="number" name="age" value={employee.age} onChange={handleChange} />
              {errors.age && <p className="error">{errors.age}</p>}
            </div>
            <div className="form-group">
              <label>Gender<span className="Hastage">*</span></label>
              <select name="gender" value={employee.gender} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              {errors.gender && <p className="error">{errors.gender}</p>}
            </div>
          </div>

          {/* Department, Job, Industry */}
          <div className="form-row">
            <div className="form-group">
              <label>Department<span className="Hastage">*</span></label>
              <input type="text" name="department" value={employee.department} onChange={handleChange} />
              {errors.department && <p className="error">{errors.department}</p>}
            </div>
            <div className="form-group">
              <label>Job Title<span className="Hastage">*</span></label>
              <input type="text" name="jobTitle" value={employee.jobTitle} onChange={handleChange} />
              {errors.jobTitle && <p className="error">{errors.jobTitle}</p>}
            </div>
            <div className="form-group">
              <label>Industry Name<span className="Hastage">*</span></label>
              <input type="text" name="industryName" value={employee.industryName} onChange={handleChange} />
              {errors.industryName && <p className="error">{errors.industryName}</p>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Salary<span className="Hastage">*</span></label>
              <input type="text" name="salary" value={employee.salary} onChange={handleChange} />
              {errors.salary && <p className="error">{errors.salary}</p>}
            </div>
            <div className="form-group">
              <label>Join Date<span className="Hastage">*</span></label>
              <input type="date" name="joinDate" value={employee.joinDate} onChange={handleChange} />
              {errors.joinDate && <p className="error">{errors.joinDate}</p>}
            </div>
            <div className="form-group">
              <label>Experience<span className="Hastage">*</span></label>
              <input type="number" step="0.1" name="experienceYears" value={employee.experienceYears} onChange={handleChange} />
              {errors.experienceYears && <p className="error">{errors.experienceYears}</p>}
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Shift Time<span className="Hastage">*</span></label>
              <input type="text" name="shiftTime" value={employee.shiftTime} onChange={handleChange} />
              {errors.shiftTime && <p className="error">{errors.shiftTime}</p>}
            </div>
            <div className="form-group">
              <label>Contact No<span className="Hastage">*</span></label>
              <input type="text" name="contactNo" value={employee.contactNo} onChange={handleChange} />
              {errors.contactNo && <p className="error">{errors.contactNo}</p>}
            </div>
            <div className="form-group">
              <label>City<span className="Hastage">*</span></label>
              <input type="text" name="city" value={employee.city} onChange={handleChange} />
              {errors.city && <p className="error">{errors.city}</p>}
            </div>
          </div>
          <div className="button-row">
            <button type="submit" className="save-btn">{id ? "Update" : "Save"}</button>
            <button type="button" className="cancel-btn" onClick={() => navigate("/employee")}>Cancel</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EmployeeDetails;
