
import React, { useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, LogOut, UserCircle } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem("token");

  let user = {};
  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const isLoggedIn = Boolean(token);
  const role = user.role;
  const isStudent = isLoggedIn && role === "STUDENT";
  const isRecruiter = isLoggedIn && role === "RECRUITER";

  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    closeMenu();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="nav-logo" onClick={closeMenu}>
          CareerBridge
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`nav-links ${isOpen ? "active" : ""}`}>

          <NavLink to="/" onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/jobs" onClick={closeMenu}>
            Find Jobs
          </NavLink>

          <a href="#how-it-works" onClick={closeMenu}>
            How it works
          </a>

          {isStudent && (
            <>
              <NavLink to="/student/dashboard" onClick={closeMenu}>
                Dashboard
              </NavLink>

              <NavLink to="/student/profile" onClick={closeMenu}>
                My Profile
              </NavLink>
            </>
          )}

         {isRecruiter && (
  <>
    <span className="account-role">
      <UserCircle size={16} />
      Recruiter Account
    </span>

    <NavLink to="/recruiter/jobs/new" onClick={closeMenu}>
      Post a Job
    </NavLink>
  </>
)}
          {isLoggedIn ? (
            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              <LogOut size={16} />
              Logout
            </button>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu}>
                Login
              </NavLink>

              <Link
                to="/register"
                className="nav-cta"
                onClick={closeMenu}
              >
                Get Started
              </Link>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}
