import React, { useEffect, useState } from "react";
import "./menu.css";
import Layout from "../Layout";
import Load from "../../components/Load/Load";

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [totalClients, setTotalClients] = useState(0);
  const [activeClients, setActiveClients] = useState(0);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [recentActivities, setRecentActivities] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      const clients = JSON.parse(localStorage.getItem("clients")) || [];
      const employees = JSON.parse(localStorage.getItem("employees")) || [];

      setTotalClients(clients.length);
      setActiveClients(clients.filter((c) => c.status === "active").length);
      setTotalEmployees(employees.length);

      // ✅ Recent Activity (Last 5 added data)
      const recent = [
        ...clients.map((c) => ({
          type: "Client",
          name: c.name,
          time: c.timeStamp || "Recently"
        })),
        ...employees.map((e) => ({
          type: "Employee",
          name: e.employeeName,
          time: e.timeStamp || "Recently"
        }))
      ]
        .reverse()
        .slice(0, 5);

      setRecentActivities(recent);
      setLoading(false);
    }, 800);
  }, []);

  return (
    <>
      <Layout />
      {loading ? (
        <Load />
      ) : (
        <div className="dashboard">
          <h1>Dashboard Overview</h1>

          <div className="stats-row">
             <div className="card">
              <h3>Total Employees</h3>
              <p className="value">{totalEmployees}</p>
            </div>
            <div className="card">
              <h3>Total Clients</h3>
              <p className="value">{totalClients}</p>
            </div>

            <div className="card">
              <h3>Active Clients</h3>
              <p className="value">{activeClients}</p>
            </div>
          </div>

          <div className="recent">
            <h2>Recent Activity</h2>
            <ul className="recent-list">
              {recentActivities.length > 0 ? (
                recentActivities.map((a, idx) => (
                  <li key={idx}>
                    <span className="icon">
                      {a.type === "Client" ? "👤" : "👷"}
                    </span>
                    {a.type} <b>{a.name}</b> added — {a.time}
                  </li>
                ))
              ) : (
                <p style={{ color: "#777" }}>No Recent Activity Found</p>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export default Dashboard;
