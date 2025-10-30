import React, { useEffect, useState } from "react";
import Layout from "../Layout";
import Load from "../../components/Load/Load";

const Home = () => {
  const [loading, setLoading] = useState(true);

  const [totalClients, setTotalClients] = useState(0);
  const [activeClientsCount, setActiveClientsCount] = useState(0);
  const [inactiveClientsCount, setInactiveClientsCount] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      const storedClients = JSON.parse(localStorage.getItem("clients")) || [];

      setTotalClients(storedClients.length);

      const activeCount = storedClients.filter( (client) => client.status === "active" ).length;

      const inactiveCount = storedClients.filter(
        (client) => client.status === "inactive"
      ).length;

      setActiveClientsCount(activeCount);
      setInactiveClientsCount(inactiveCount);

      setLoading(false);
    }, 700);
  }, []);

  return (
    <>
      <Layout />
      {loading ? (
        <Load />
      ) : (
        <div className="dashboard">
          <h1>Welcome Home</h1>

          <div className="stats-row">

            {/* ✅ Total Clients */}
            <div className="card">
              <h3>Total Clients</h3>
              <p className="value">{totalClients}</p>
            </div>

            {/* ✅ Active Clients */}
            <div className="card">
              <h3>Active Clients</h3>
              <p className="value">{activeClientsCount}</p>
            </div>

            {/* ✅ Inactive Clients */}
            <div className="card">
              <h3>InActive Clients</h3>
              <p className="value">{inactiveClientsCount}</p>
            </div>
          </div>

          <div className="recent">
            <h2>Quick Links</h2>
            <ul className="recent-list">
              <li>📄 View Reports</li>
              <li>💬 Check Messages</li>
              <li>⚙️ Settings</li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
