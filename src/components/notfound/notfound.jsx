import { Link } from "react-router-dom";
import "./notfound.css";

const NotFound = () => {
  const isAuthenticated = localStorage.getItem("party_menu_token") !== null;

  return (
    <div className="notfound-container">
      <h1 className="notfound-code">404</h1>
      <h2 className="notfound-title">Page Not Found</h2>
      <p className="notfound-message">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link to={isAuthenticated ? "/" : "/signin"} className="notfound-button">
        Back to Menu
      </Link>
    </div>
  );
};

export default NotFound;