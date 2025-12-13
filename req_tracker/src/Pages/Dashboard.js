import { useNavigate } from "react-router-dom";
import "../Style/Dashboard.css";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
    
      <div className="status-box">
        <h3>Status Summary</h3>
        <p>Open: 0</p>
        <p>In Progress: 0</p>
        <p>Resolved: 0</p>
      </div>

      <h3 className="recent-title">Recent Requests</h3>

      <table className="request-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Status</th>
            <th>View</th>
          </tr>
        </thead>
      </table>

   
      <button
        className="raise-btn"
        onClick={() => navigate("/app/createrequest")
}
      >
        + Raise New Request
      </button>
    </div>
  );
};

export default Dashboard;
