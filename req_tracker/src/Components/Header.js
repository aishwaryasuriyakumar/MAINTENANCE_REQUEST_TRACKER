
import { NavLink } from "react-router-dom";

const Header = () => {
    return (
        <header className="header">
            
            <h2 className="app-title">Maintenance Request Tracker</h2>

             <div className="links">
              <NavLink to="/">Dashboard</NavLink>
              <NavLink to="/app/myrequests">My Requests</NavLink>
              <NavLink to="/app/createrequest">Add Request</NavLink>
              <button className="logout-btn">Logout</button>
            </div>

        </header>
    );
};

export default Header;
