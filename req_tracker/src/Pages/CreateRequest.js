import "../Style/CreateRequest.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateRequest = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "asas",
    category: "",
    location: "",
    description: "",
    priority: "",
    status: "Open",
    date: new Date().toISOString().split("T")[0],
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      aa: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Request Submitted:", formData);
    alert("Request Submitted Successfully!");
    navigate("/dashboard");
  };

  return (
    <div className="create-page">
      <div className="create-container">
        <h2>Create New Request</h2>

        <form className="create-form" onSubmit={handleSubmit}>
          <label>Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter request title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option>Electrical</option>
            <option>Plumbing</option>
            <option>Carpentry</option>
            <option>Cleaning</option>
            <option>General</option>
          </select>

          <label>Location</label>
          <input
            type="text"
            name="location"
            placeholder="Enter room / block number"
            value={formData.location}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            placeholder="Enter detailed description"
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>

          <label>Priority</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            required
          >
            <option value="">Select priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>

          <button type="submit" className="submit-btn">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateRequest;
