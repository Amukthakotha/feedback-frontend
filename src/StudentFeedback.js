import React, { useState } from 'react';

const categories = [
  "Faculty",
  "Labs",
  "Infrastructure",
  "Sports",
  "Activity Clubs",
  "Food",
  "Library",
];

function StudentFeedback({ student }) {
  const [form, setForm] = useState({
    category: categories[0],
    comments: "",
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleReset = () => {
    setForm({ category: categories[0], comments: "" });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if(form.comments.length < 1 || form.comments.length > 500) {
      alert("Comments should be between 1 and 500 characters");
      return;
    }
    const feedback = {
      studentId: student.username,
      studentName: student.username,
      category: form.category,
      comments: form.comments,
    };
    await fetch('http://localhost:8080/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify(feedback)
    });
    alert("Feedback submitted");
    handleReset();
  };

  return (
    <div className="login-bg">
      <div className="login-glass-card">
        <h1>Submit Feedback</h1>
        <form onSubmit={handleSubmit}>
          <label className="input-label">
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="input-field"
              required
              style={{ color: '#4a279c', background: 'transparent' }}
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </label>
          <label className="input-label">
            <textarea
              name="comments"
              value={form.comments}
              onChange={handleChange}
              placeholder="Your feedback (1-500 chars)"
              maxLength={500}
              rows={3}
              required
              className="input-field"
              style={{ resize: 'vertical', background: 'transparent', color: '#4a279c' }}
            />
          </label>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '18px' }}>
            <button type="reset" className="login-button" style={{ width: '47%' }} onClick={handleReset}>Reset</button>
            <button type="submit" className="login-button" style={{ width: '47%' }}>Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentFeedback;
