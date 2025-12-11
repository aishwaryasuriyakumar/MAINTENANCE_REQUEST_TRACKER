import "../Style/Dashboard.css";
import { NavLink, useOutletContext } from "react-router-dom";

const Dashboard = () => {

  const { data } = useOutletContext();

  const openCount = data.filter(req => req.status === "Open").length;
  const progressCount = data.filter(req => req.status === "In Progress").length;
  const resolvedCount = data.filter(req => req.status === "Resolved").length;

  const recentRequests = data.slice(0, 3);

  return (
    <div className="dashboard-wrapper">

      <div className="status-box">
        <h3>Status Summary</h3>
        <p>Open: {openCount}</p>
        <p>In Progress: {progressCount}</p>
        <p>Resolved: {resolvedCount}</p>
      </div>
  
      <div className="recent-box">
        <h3>Recent Requests</h3>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>View</th>
            </tr>
          </thead>

          <tbody>
            {recentRequests.map((req) => (
              <tr key={req.id}>
                <td>{req.title}</td>
                <td>{req.category}</td>
                <td>{req.status}</td>
                <td>
                  <NavLink to={`/request/${req.id}`} className="view-btn">
                    →
                  </NavLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <NavLink to="/createrequest" className="raise-btn">
          + Raise New Request
        </NavLink>
      </div>

    </div>
  );
};

export default Dashboard;
