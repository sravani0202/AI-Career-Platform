import React, { useState } from 'react';
import { analyzeResume } from '../services/api';
import './Home.css';

function Home() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  // 🔥 HANDLE ANALYSIS
  const handleSubmit = async () => {
    if (!file) {
      alert("Please upload a file");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await analyzeResume(formData);

      console.log("API Response:", res.data);

      // ✅ Show result
      setResult(res.data);

      // 🔥 STORE MULTIPLE HISTORY
      const existingData =
        JSON.parse(localStorage.getItem("analysisHistory")) || [];

      existingData.push(res.data);

      localStorage.setItem(
        "analysisHistory",
        JSON.stringify(existingData)
      );

    } catch (error) {
      console.error("ERROR:", error);

      alert(
        "Error: " +
        (error.response?.data?.error || "Something went wrong")
      );
    }
  };

  return (
    <div className="dashboard">
      <h1>Resume Analyzer</h1>

      {/* Upload Section */}
      <div className="upload-card">
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={handleSubmit}>Analyze Resume</button>
      </div>

      {/* Result Section */}
      {result && (
        <div className="result-card">
          <h2>Analysis Result</h2>

          {/* Skills */}
          <div className="skills">
            {result.skills && result.skills.length > 0 ? (
              result.skills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                </span>
              ))
            ) : (
              <p>No skills found</p>
            )}
          </div>

          {/* Role */}
          <div className="role">
            Recommended Role:{" "}
            <strong>{result.role || "Not identified"}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;