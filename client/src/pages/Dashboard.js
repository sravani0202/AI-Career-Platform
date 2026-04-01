import React, { useEffect, useState } from 'react';

function Dashboard() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("analysisHistory");

    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  // 🔥 Calculate top role (optional upgrade)
  const roles = history.map(item => item.role);
  const topRole = roles.length ? roles[roles.length - 1] : "No data";

  return (
    <div>
      <h1>Dashboard</h1>

      {/* Summary Cards */}
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={cardStyle}>
          <h3>Resumes Analyzed</h3>
          <p>{history.length}</p>
        </div>

        <div style={cardStyle}>
          <h3>Latest Role</h3>
          <p>{topRole}</p>
        </div>

        <div style={cardStyle}>
          <h3>Skills Found</h3>
          <p>
            {history.length > 0
              ? history[history.length - 1].skills.join(", ")
              : "No data"}
          </p>
        </div>
      </div>

      {/* 🔥 History List */}
      <h2 style={{ marginTop: "30px" }}>Resume History</h2>

      {history.length > 0 ? (
        history.map((item, index) => (
          <div key={index} style={historyCard}>
            <p><strong>Role:</strong> {item.role}</p>
            <p><strong>Skills:</strong> {item.skills.join(", ")}</p>
          </div>
        ))
      ) : (
        <p>No resumes analyzed yet</p>
      )}
    </div>
  );
}

const cardStyle = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  width: "200px"
};

const historyCard = {
  background: "#fff",
  padding: "15px",
  marginTop: "10px",
  borderRadius: "10px",
  boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
};

export default Dashboard;