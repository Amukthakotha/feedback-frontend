import React, { useEffect, useState } from "react";

function AdminFeedbackList() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [commentText, setCommentText] = useState({});

  // Load all feedback on page load
  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = () => {
    fetch("http://localhost:8080/api/feedback/all")
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch((err) => console.error("Error fetching feedback:", err));
  };

  // Submit Comment
  const submitComment = async (id) => {
    const comment = commentText[id];

    if (!comment || comment.trim() === "") {
      alert("Enter a comment before submitting");
      return;
    }

    const res = await fetch(`http://localhost:8080/api/feedback/${id}/comment`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        comment: comment,   // MUST match backend AdminComment.java
      }),
    });

    if (res.ok) {
      alert("Comment added successfully!");

      setCommentText({ ...commentText, [id]: "" }); // clear textarea
      loadFeedback(); // reload list
    } else {
      alert("Failed to add comment");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>All Student Feedback</h2>

      {feedbacks.length === 0 ? (
        <p>No feedbacks found.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ width: "100%", marginTop: "20px", borderCollapse: "collapse" }}
        >
          <thead style={{ backgroundColor: "#0d6efd", color: "white" }}>
            <tr>
              <th>ID</th>
              <th>Student Reg No</th>
              <th>Subject</th>
              <th>Feedback</th>
              <th>Rating</th>
              <th>Admin Comment</th>
              <th>Add / Update</th>
            </tr>
          </thead>

          <tbody>
            {feedbacks.map((fb) => (
              <tr key={fb.id}>
                <td>{fb.id}</td>
                <td>{fb.studentRegNo}</td>
                <td>{fb.subject}</td>
                <td>{fb.feedbackText}</td>
                <td>{fb.rating}</td>

                {/* Existing Admin Comment */}
                <td>
                  {fb.adminComment ? (
                    <>
                      <b>{fb.adminComment.comment}</b>
                      <br />
                      <small>{fb.adminComment.commentDate}</small>
                    </>
                  ) : (
                    "No comment yet"
                  )}
                </td>

                {/* Add New Comment */}
                <td>
                  <textarea
                    placeholder="Write a comment..."
                    value={commentText[fb.id] || ""}
                    onChange={(e) =>
                      setCommentText({ ...commentText, [fb.id]: e.target.value })
                    }
                    style={{ width: "180px", height: "70px" }}
                  />

                  <br />

                  <button
                    onClick={() => submitComment(fb.id)}
                    style={{
                      marginTop: "8px",
                      backgroundColor: "#28a745",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Submit
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminFeedbackList;
