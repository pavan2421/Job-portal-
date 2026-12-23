
import React from "react";
import { Routes, Route } from "react-router-dom";

import RecruiterDashboard from "./pages/RecruiterDashboard";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import Dashboard from "./pages/Dashboard";
import MyProfile from "./pages/MyProfile";
import JobDetails from "./pages/JobDetails";
import PostJob from "./pages/PostJob";

import { Login, Register } from "./pages/Auth";

import "./App.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="brand">
          <span className="brand-mark">✦</span>
          Career<span className="brand-accent">Bridge</span>
        </div>

        <p>Connecting talent with opportunity.</p>
        <small>© 2026 CareerBridge. Demo project.</small>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/student/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/student/profile"
          element={<MyProfile />}
        />

        <Route
  path="/recruiter/jobs/new"
  element={<PostJob />}
/>

    <Route
  path="/recruiter/dashboard"
  element={<RecruiterDashboard />}
/>
      </Routes>

      <Footer />
    </>
  );
}
