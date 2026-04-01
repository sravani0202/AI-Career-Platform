import React, { useEffect, useState } from 'react';

function Profile() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("analysisHistory");

    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  // 🔥 DELETE FUNCTION
  const handleDelete = (indexToDelete) => {
    const updatedHistory = history.filter(
      (_, index) => index !== indexToDelete
    );

    // Update state
    setHistory(updatedHistory);

    // Update localStorage
    localStorage.setItem(
      "analysisHistory",
      JSON.stringify(updatedHistory)
    );
  };

  return (
    <div>
      <h1>Profile</h1>

      {history.length > 0 ? (
        history.map((item, index) => (
          <div key={index} style={card}>
            <p><strong>Resume #{index + 1}</strong></p>

            <p><strong>Role:</strong> {item.role}</p>

            <p><strong>Skills:</strong></p>
            <ul>
              {item.skills.map((skill, i) => (
                <li key={i}>{skill}</li>
              ))}
            </ul>

            {/* 🔥 DELETE BUTTON */}
            <button
              style={deleteBtn}
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>
          </div>
        ))
      ) : (
        <p>No resumes analyzed yet</p>
      )}
    </div>
  );
}

const card = {
  background: "#fff",
  padding: "20px",
  marginTop: "15px",
  borderRadius: "10px",
  width: "350px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

const deleteBtn = {
  marginTop: "10px",
  padding: "8px 15px",
  background: "red",
  color: "white",
  border: "none",
  cursor: "pointer",
  borderRadius: "5px"
};

export default Profile;