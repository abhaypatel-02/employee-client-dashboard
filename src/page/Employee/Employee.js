import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import Layout from "../Layout";
import Load from "../../components/Load/Load";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import ReactPaginate from "react-paginate";
import "./Employee.css";

const Employee = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [itemOffset, setItemOffset] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  // Load or Initialize Data
  useEffect(() => {
    let stored = JSON.parse(localStorage.getItem("employees")) || [];

    if (stored.length === 0) {
      stored = [
        {
          id: 101,
          employeeName: "Rajesh Patel",
          age: 32,
          gender: "Male",
          department: "Production",
          jobTitle: "Machine Operator",
          industryName: "Ceramic Tiles",
          salary: "25000",
          joinDate: "2020-04-15",
          experienceYears: "4.5",
          shiftTime: "08:00–16:00",
          contactNo: "9876543210",
          city: "Morbi",
        },
        {
          id: 102,
          employeeName: "Neha Joshi",
          age: 28,
          gender: "Female",
          department: "Quality Check",
          jobTitle: "QC Engineer",
          industryName: "Vitrified Tiles",
          salary: "35000",
          joinDate: "2021-01-20",
          experienceYears: "3.8",
          shiftTime: "09:00–17:00",
          contactNo: "9823456789",
          city: "Morbi",
        },
      ];
      localStorage.setItem("employees", JSON.stringify(stored));
    }

    setTimeout(() => {
      setEmployees(stored);
      setFilteredEmployees(stored);
      setLoading(false);
    }, 500);
  }, []);

  // Delete
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will remove employee!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#38ce34",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((res) => {
      if (res.isConfirmed) {
        let updated = employees.filter((e) => e.id !== id);
        setEmployees(updated);
        setFilteredEmployees(updated);
        localStorage.setItem("employees", JSON.stringify(updated));
        Swal.fire("Deleted!", "Employee removed.", "success");
      }
    });
  };

  // Search
  const handleSearch = (e) => {
    const v = e.target.value.toLowerCase();
    setSearchTerm(v);
    const filtered = employees.filter(
      (emp) =>
        emp.employeeName.toLowerCase().includes(v) ||
        emp.department.toLowerCase().includes(v) ||
        emp.city.toLowerCase().includes(v)
    );
    setFilteredEmployees(filtered);
    setItemOffset(0);
  };

  // Sorting
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sorted = [...filteredEmployees].sort((a, b) =>
      direction === "asc"
        ? a[key].toString().localeCompare(b[key].toString())
        : b[key].toString().localeCompare(a[key].toString())
    );

    setSortConfig({ key, direction });
    setFilteredEmployees(sorted);
  };

  const renderArrow = (key) => {
    if (sortConfig.key !== key) return "↑↓";
    return sortConfig.direction === "asc" ? "↑" : "↓";
  };

  // Pagination
  const endOffset = itemOffset + itemsPerPage;
  const currentItems = filteredEmployees.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(filteredEmployees.length / itemsPerPage);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % filteredEmployees.length;
    setItemOffset(newOffset);
  };

  return (
    <>
      <Layout />
      <div className="employee-page">
        <div className="employee-header">
          <h2>Employee List</h2>

          <div className="header-right">
            <input
              type="text"
              className="search-box"
              placeholder="Search by name / department / city..."
              value={searchTerm}
              onChange={handleSearch}
            />
            <Link to="/employee/add" className="add-btn">
              Add Employee
            </Link>
          </div>
        </div>

        {loading ? (
          <Load />
        ) : (
          <div className="employee-table-wrapper">
            <table className="employee-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th onClick={() => handleSort("employeeName")} className="sortable">
                    Name <span className="sort-icon">{renderArrow("employeeName")}</span>
                  </th>
                  <th>Age</th>
                  <th>Gender</th>
                  <th onClick={() => handleSort("department")} className="sortable">
                    Department{" "}
                    <span className="sort-icon">{renderArrow("department")}</span>
                  </th>
                  <th>Job Title</th>
                  <th>Industry</th>
                  <th>Salary</th>
                  <th>Join Date</th>
                  <th>Experience</th>
                  <th>Shift</th>
                  <th>Contact</th>
                  <th onClick={() => handleSort("city")} className="sortable">
                    City <span className="sort-icon">{renderArrow("city")}</span>
                  </th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {currentItems.length > 0 ? (
                  currentItems.map((emp, i) => (
                    <tr key={emp.id}>
                      <td>{itemOffset + i + 1}</td>
                      <td>{emp.employeeName}</td>
                      <td>{emp.age}</td>
                      <td>{emp.gender}</td>
                      <td>{emp.department}</td>
                      <td>{emp.jobTitle}</td>
                      <td>{emp.industryName}</td>
                      <td>{emp.salary}</td>
                      <td>{emp.joinDate}</td>
                      <td>{emp.experienceYears}</td>
                      <td>{emp.shiftTime}</td>
                      <td>{emp.contactNo}</td>
                      <td>{emp.city}</td>
                      <td>
                        <Link to={`/employee/${emp.id}`} className="edit-btn">
                          <FaEdit />
                        </Link>
                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(emp.id)}
                        >
                          <MdDelete />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="14" style={{ textAlign: "center", color: "#777" }}>
                      No employees found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="table-footer">
              <label className="entries-label">
                Show
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemOffset(0);
                    setItemsPerPage(Number(e.target.value));
                  }}
                  className="entries-select"
                >
                  <option value={2}>2</option>
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                entries
              </label>

               <div className="showing-text">
                Showing {itemOffset + 1} to{" "}
                {endOffset > filteredEmployees.length
                  ? filteredEmployees.length
                  : endOffset}{" "}
                of {filteredEmployees.length} entries
              </div>
              <ReactPaginate
                breakLabel="..."
                nextLabel="Next ›"
                previousLabel="‹ Prev"
                onPageChange={handlePageClick}
                pageRangeDisplayed={3}
                marginPagesDisplayed={1}
                pageCount={pageCount}
                containerClassName="pagination"
                activeClassName="active"
                pageClassName="page-item"
                pageLinkClassName="page-link"
                previousClassName="page-item"
                nextClassName="page-item"
                breakClassName="page-item dots"
                breakLinkClassName="page-link"
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Employee;
