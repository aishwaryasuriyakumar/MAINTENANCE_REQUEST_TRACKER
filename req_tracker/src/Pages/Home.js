import "../Style/Home.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <div className="home-container">
        
        <h1>Welcome to Maintenance Request Tracker</h1>
        <p>Submit issues easily, track progress, and stay updated!</p>

        <div className="home-buttons">
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/register")}>Register</button>
        </div>

      </div>
    </div>
  );
};

export default Home;
