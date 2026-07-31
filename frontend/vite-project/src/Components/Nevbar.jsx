import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import './Nevbar.css';

function Navbar({ isLoggedIn, onLogout }) {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/" className="logo-link">📝 TodoApp</Link>
      </div>
      <ul className="nav-links">
        {isLoggedIn ? (
          <>
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => isActive ? "nav-item-active" : "nav-item"}
              >
                 Task List
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/add" 
                className={({ isActive }) => isActive ? "nav-item-active" : "nav-item"}
              >
              add task
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/about" 
                className={({ isActive }) => isActive ? "nav-item-active" : "nav-item"}
              >
                About
              </NavLink>
            </li>
            <li>
              <button onClick={handleLogoutClick} className="logout-btn">
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink 
                to="/login" 
                className={({ isActive }) => isActive ? "nav-item-active" : "nav-item"}
              >
                Login
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/signup" 
                className={({ isActive }) => isActive ? "nav-item-active" : "nav-item"}
              >
                Sign Up
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
