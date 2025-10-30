import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import "./Client.css";
import Layout from "../Layout";
import Load from "../../components/Load/Load";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import ReactPaginate from "react-paginate";

function Client() {
  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const [nameSortDir, setNameSortDir] = useState(null);
  const [emailSortDir, setEmailSortDir] = useState(null);

  const [itemOffset, setItemOffset] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    const storedClients = JSON.parse(localStorage.getItem("clients")) || [];
    const timer = setTimeout(() => {
      setClients(storedClients);
      setFilteredClients(storedClients);
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#38ce34",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        const updatedClients = clients.filter((c) => c.id !== id);
        setClients(updatedClients);
        setFilteredClients(updatedClients);
        localStorage.setItem("clients", JSON.stringify(updatedClients));
        Swal.fire("Deleted!", "Client has been deleted.", "success");
      }
    });
  };

  const sortColumn = (key) => {
    const direction =
      key === "name"
        ? nameSortDir === "asc"
          ? "desc"
          : "asc"
        : emailSortDir === "asc"
          ? "desc"
          : "asc";

    const sorted = [...filteredClients].sort((a, b) =>
      key === "name"
        ? a.name.localeCompare(b.name) * (direction === "asc" ? 1 : -1)
        : a.email.localeCompare(b.email) * (direction === "asc" ? 1 : -1)
    );

    setFilteredClients(sorted);
    if (key === "name") {
      setNameSortDir(direction);
      setEmailSortDir(null);
    } else {
      setEmailSortDir(direction);
      setNameSortDir(null);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchTerm(value);
   const filtered = clients.filter((client) =>
  (client.name && client.name.toString().toLowerCase().includes(searchTerm)) ||
  (client.service && client.service.toString().toLowerCase().includes(searchTerm)) ||
  (client.city && client.city.toString().toLowerCase().includes(searchTerm))
);
    setFilteredClients(filtered);
    setItemOffset(0);
  };

  const showHobbiesPopup = (hobbies = []) => {
    Swal.fire({
      title: "Hobbies",
      html: hobbies.length ? hobbies.join(", ") : "No hobbies selected",
      confirmButtonColor: "#38ce34",
    });
  };

  const showDescriptionPopup = (desc = "") => {
    Swal.fire({
      title: "Description",
      html: desc ? `<p style='text-align:left;'>${desc}</p>` : "No description",
      confirmButtonColor: "#38ce34",
    });
  };

  const endOffset = itemOffset + itemsPerPage;
  const currentItems = filteredClients.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(filteredClients.length / itemsPerPage);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % filteredClients.length;
    setItemOffset(newOffset);
  };

  return (
    <>
      <Layout />
      <div className="client-page">
        <div className="client-header">
          <h2>Clients</h2>

          <div className="header-right">
            <input
              type="text"
              className="search-box"
              placeholder="Search by name, email, or service..."
              value={searchTerm}
              onChange={handleSearch}
            />
            <Link to="/add-client" className="add-btn">
              Add Client
            </Link>
          </div>
        </div>

        {loading ? (
          <Load />
        ) : (
          <>
            <table className="client-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th onClick={() => sortColumn("name")} style={{ cursor: "pointer" }}>
                    Name ⇅
                  </th>
                  <th onClick={() => sortColumn("email")} style={{ cursor: "pointer" }}>
                    Email ⇅
                  </th>
                  <th>Number</th>
                  <th>Service</th>
                  <th>Birth Date</th> {/* NEW COLUMN */}
                  <th>Hobbies</th>
                  <th>Status</th>
                  <th>Description</th>
                  <th style={{ textAlign: "center" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.length > 0 ? (
                  currentItems.map((client, index) => (
                    <tr key={client.id}>
                      <td>{itemOffset + index + 1}</td>
                      <td>{client.name}</td>
                      <td>{client.email}</td>
                      <td>{client.number}</td>
                      <td>{client.service || "-"}</td>

                      {/*Birth Date */}
                      <td>
                        {client.birthDate
                          ? new Date(client.birthDate).toLocaleDateString("en-GB")
                          : "-"}
                      </td>

                      {/*Hobbies */}
                      <td>
                        {Array.isArray(client.hobby) ? (
                          client.hobby.length > 2 ? (
                            <>
                              {client.hobby.slice(0, 2).join(", ")}...
                              <span
                                onClick={() =>
                                  Swal.fire({
                                    title: `${client.name}'s Hobbies`,
                                    text: client.hobby.join(", "),
                                    confirmButtonColor: "#38ce34",
                                  })
                                }
                                className="see-more"
                              >
                                See more
                              </span>
                            </>
                          ) : (
                            client.hobby.join(", ")
                          )
                        ) : (
                          client.hobby || "-"
                        )}
                      </td>

                      {/* Status */}
                      <td>
                        {client.status ? (
                          <span
                            className={`status-badge ${
                              client.status === "active" ? "active" : "inactive"
                            }`}
                          >
                            {client.status === "active" ? "Active" : "Inactive"}
                          </span>
                        ) : (
                          "-"
                        )}
                      </td>

                      {/*Description*/}
                      <td>
                        {client.description ? (
                          client.description.length > 30 ? (
                            <>
                              {client.description.slice(0, 30)}...
                              <span
                                className="see-more"
                                onClick={() => showDescriptionPopup(client.description)}
                              >
                                see more
                              </span>
                            </>
                          ) : (
                            client.description
                          )
                        ) : (
                          "-"
                        )}
                      </td>

                      {/*Action Buttons*/}
                      <td>
                        
                        <Link to={`/edit-client/${client.id}`} className="edit-btn">
                          <FaEdit />
                        </Link>
                        <button
                          onClick={() => handleDelete(client.id)}
                          className="delete-btn"
                        >
                          <MdDelete />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="10" style={{ textAlign: "center", color: "#777" }}>
                      No matching records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* 🧩 Pagination Footer */}
            <div className="table-footer">
              <div className="left-controls">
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
              </div>

              <div className="showing-text">
                Showing {itemOffset + 1} to{" "}
                {endOffset > filteredClients.length
                  ? filteredClients.length
                  : endOffset}{" "}
                of {filteredClients.length} entries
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
          </>
        )}
      </div>
    </>
  );
}

export default Client;
