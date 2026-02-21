import React, { useState } from "react";

export default function PositionsList({ positions }) {
  const [applications, setApplications] = useState(() =>
    positions.reduce((acc, position) => {
      acc[position.id] = { repoUrl: "", loading: false };
      return acc;
    }, {})
  );

  const handleChange = (id, value) => {
    setApplications((prev) => ({
      ...prev,
      [id]: { ...prev[id], repoUrl: value },
    }));
  };

  const handleSubmit = async (id) => {
    const repoUrl = applications[id].repoUrl;

    if (!repoUrl) {
      alert("Please enter your GitHub repository URL.");
      return;
    }

    try {
      setApplications((prev) => ({
        ...prev,
        [id]: { ...prev[id], loading: true },
      }));

      const response = await fetch(
      "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net/api/candidate/apply-to-job",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uuid: "bb4072e4-00fa-4b67-8861-13a50be8b885",
          jobId: id,
          candidateId: "74076297005",
          applicationId: "77740773005",
          repoUrl: repoUrl,
        }),
      }
    )
    
    const data = await response.json();

    console.log("Response body:", data);

      alert("Application submitted successfully!");

      setApplications((prev) => ({
        ...prev,
        [id]: { repoUrl: "", loading: false },
      }));
    } catch (error) {
      alert("Something went wrong.");
      setApplications((prev) => ({
        ...prev,
        [id]: { ...prev[id], loading: false },
      }));
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Open Positions</h2>

      {positions.map((position) => (
        <div key={position.id} style={styles.card}>
          <h3 style={styles.title}>{position.title}</h3>

          <input
            type="url"
            placeholder="https://github.com/your-repo"
            value={applications[position.id]?.repoUrl || ""}
            onChange={(e) => handleChange(position.id, e.target.value)}
            style={styles.input}
          />

          <button
            onClick={() => handleSubmit(position.id)}
            disabled={applications[position.id]?.loading}
            style={{
              ...styles.button,
              opacity: applications[position.id]?.loading ? 0.7 : 1,
            }}
          >
            {applications[position.id]?.loading ? "Submitting..." : "Submit"}
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    margin: "40px auto",
    padding: "0 20px",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    marginBottom: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "16px",
    marginBottom: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  title: {
    margin: 0,
  },
  input: {
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  button: {
    padding: "8px 12px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
};