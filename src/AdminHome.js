import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminHome() {
  const navigate = useNavigate();
  const adminName = localStorage.getItem("username");
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/feedback/all")
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  const totalFeedback = feedbacks.length;
  const recentFeedbacks = feedbacks.slice(-5).reverse();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div>
      <div style={{
        backgroundColor: "#0066ff",
        color: "white",
        padding: "12px",
        display: "flex",
        justifyContent: "space-between"
      }}>
        <h2>Welcome Admin, {adminName}</h2>

        <button 
          onClick={logout}
          style={{
            backgroundColor: "yellow",
            border: "none",
            padding: "8px 15px",
            cursor: "pointer",
            fontWeight: "bold"
          }}>
          Logout
        </button>
      </div>

      <div style={{ padding: "20px" }}>
        
        <div style={{
          width: "250px",
          padding: "20px",
          background: "#f0f0f0",
          borderRadius: "8px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
          marginBottom: "20px"
        }}>
          <h3>Total Feedbacks</h3>
          <h1 style={{ color: "#0066ff" }}>{totalFeedback}</h1>
        </div>

        <h3>Recent Feedbacks</h3>
        <table 
          border="1" 
          cellPadding="10"
          style={{ width: "100%", borderCollapse: "collapse", marginTop: "10px" }}>
          
          <thead style={{ backgroundColor: "#0066ff", color: "white" }}>
            <tr>
              <th>ID</th>
              <th>Student Reg No</th>
              <th>Category</th>
              <th>Comments</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {recentFeedbacks.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>No Feedback Found</td>
              </tr>
            ) : (
              recentFeedbacks.map((fb) => (
                <tr key={fb.id}>
                  <td>{fb.id}</td>
                  <td>{fb.studentRegNo}</td>
                  <td>{fb.category}</td>
                  <td>{fb.comments}</td>
                  <td>{fb.date}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <button 
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "green",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
          onClick={() => navigate("/feedbacks")}
        >
          View All Feedbacks
        </button>

      </div>
    </div>
  );
}

export default AdminHome;
