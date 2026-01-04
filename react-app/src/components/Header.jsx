import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({ isLoggedIn, setIsLoggedIn }) => {

  const navigate = useNavigate();
  const token = localStorage.getItem("access");

  const handleLogout = () => {
    setIsLoggedIn(false); // Log the user out
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate('/login');
  };

  return (
    <header className="navbar">
      <nav className="nav-container">
        <div className="logo">
          <Link to="/">MyApp</Link>
        </div>
        <div className="nav-links">
        <Link to="/fileupload">File Upload</Link>
          {token ? ( // Show Home, Todo, and Logout only when logged in
            <>
              <Link to="/">Home</Link>
              <Link to="/api/todos">Todo</Link>
              <button onClick={handleLogout} className="logout-button">
                Logout
              </button>
            </>
          ) : ( // Show Login and Signup when NOT logged in
            <>
              <Link to="/login">LogIn</Link>
              <Link to="/signup">SignUp</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;