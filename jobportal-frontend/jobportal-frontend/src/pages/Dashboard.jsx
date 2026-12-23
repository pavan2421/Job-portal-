
import React, { useEffect, useState } from "react";
import "./Dashboard.css";

import {
  BriefcaseBusiness,
  FileText,
  Bookmark,
  Bell,
  ArrowUpRight,
  Plus,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";
import api from "../services/api";

const emptyProfile = {
  phone: "",
  college: "",
  degree: "",
  graduationYear: "",
  skills: "",
  bio: "",
};

export default function Dashboard() {
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [profile, setProfile] = useState(emptyProfile);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Application states
  const [applications, setApplications] = useState([]);
  const [applicationsLoading, setApplicationsLoading] = useState(true);
  const [applicationsError, setApplicationsError] = useState("");

  // Load the student's existing profile.
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);

      try {
        const response = await api.get("/students/me/profile");

        setProfile({
          ...emptyProfile,
          ...response.data,
          graduationYear: response.data?.graduationYear || "",
        });
      } catch (error) {
        if (error.response?.status !== 404) {
          setMessage(
            error.response?.data?.message ||
              "Unable to load your profile."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Load applications belonging to the logged-in student.
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setApplicationsLoading(true);
        setApplicationsError("");

        const response = await api.get("/applications/me");

        // Supports an array response or common paginated/wrapped responses.
        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.content ||
            response.data?.applications ||
            [];

        setApplications(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error loading applications:", error);

        setApplicationsError(
          error.response?.data?.message ||
            "Unable to load your applications."
        );
      } finally {
        setApplicationsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Handle profile input changes.
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Save the profile in the Spring Boot backend.
  const handleSaveProfile = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");

    const profileData = {
      phone: profile.phone,
      college: profile.college,
      degree: profile.degree,
      graduationYear: profile.graduationYear
        ? Number(profile.graduationYear)
        : null,
      skills: profile.skills,
      bio: profile.bio,
    };

    try {
      const response = await api.put(
        "/students/me/profile",
        profileData
      );

      setProfile({
        ...emptyProfile,
        ...response.data,
        graduationYear: response.data?.graduationYear || "",
      });

      setMessage("Your profile has been saved successfully!");
      setShowProfileForm(false);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to save your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Calculate profile completion.
  const profileFields = [
    profile.phone,
    profile.college,
    profile.degree,
    profile.graduationYear,
    profile.skills,
    profile.bio,
  ];

  const completedFields = profileFields.filter(
    (field) =>
      field !== "" &&
      field !== null &&
      field !== undefined
  ).length;

  const profileStrength = Math.round(
    (completedFields / profileFields.length) * 100
  );

  // Convert application status into readable text.
  const getStatusLabel = (status) => {
    const normalizedStatus = (status || "APPLIED").toUpperCase();

    const labels = {
      APPLIED: "Applied",
      UNDER_REVIEW: "Under review",
      SHORTLISTED: "Shortlisted",
      REJECTED: "Not selected",
      HIRED: "Hired",
    };

    return labels[normalizedStatus] || normalizedStatus.replaceAll("_", " ");
  };

  // Assign existing dashboard status CSS classes.
  const getStatusClass = (status) => {
    const normalizedStatus = (status || "APPLIED").toUpperCase();

    if (normalizedStatus === "REJECTED") {
      return "rejected";
    }

    if (
      normalizedStatus === "SHORTLISTED" ||
      normalizedStatus === "HIRED"
    ) {
      return "shortlisted";
    }

    return "pending";
  };

  return (
    <main className="page-shell container">
      {/* Dashboard welcome section */}
      <div className="dashboard-welcome">
        <div>
          <span className="section-kicker">
            STUDENT WORKSPACE
          </span>

          <h1>
            Good morning, Pavan <span>✦</span>
          </h1>

          <p>
            Keep your profile fresh and stay ready for the right
            opportunity.
          </p>
        </div>

        <Link to="/jobs" className="btn btn-primary">
          <Plus size={17} /> Explore jobs
        </Link>
      </div>

      {/* Dashboard statistics */}
      <div className="dashboard-stats">
        <div className="dash-stat">
          <span className="dash-icon">
            <BriefcaseBusiness />
          </span>

          <div>
            <strong>
              {applicationsLoading ? "..." : applications.length}
            </strong>
            <small>Applications sent</small>
          </div>
        </div>

        <div className="dash-stat">
          <span className="dash-icon purple">
            <FileText />
          </span>

          <div>
            <strong>—</strong>
            <small>Profile views</small>
          </div>
        </div>

        <div className="dash-stat">
          <span className="dash-icon green">
            <Bookmark />
          </span>

          <div>
            <strong>—</strong>
            <small>Saved jobs</small>
          </div>
        </div>

        <div className="dash-stat">
          <span className="dash-icon orange">
            <Bell />
          </span>

          <div>
            <strong>—</strong>
            <small>New updates</small>
          </div>
        </div>
      </div>

      {/* Dashboard content */}
      <div
        className={`dashboard-grid ${
          showProfileForm ? "profile-editing" : ""
        }`}
      >
        {/* Recent applications */}
        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Recent applications</h2>
              <p>Keep track of your job search.</p>
            </div>

            <Link to="/jobs" className="text-link">
              Find jobs <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Loading state */}
          {applicationsLoading && (
            <p className="form-message">
              Loading your applications...
            </p>
          )}

          {/* Error state */}
          {!applicationsLoading && applicationsError && (
            <div>
              <p className="form-message">
                {applicationsError}
              </p>

              <button
                className="btn btn-outline"
                type="button"
                onClick={() => window.location.reload()}
              >
                Retry
              </button>
            </div>
          )}

          {/* Empty state */}
          {!applicationsLoading &&
            !applicationsError &&
            applications.length === 0 && (
              <div className="empty-applications">
                <BriefcaseBusiness size={35} />

                <h3>No applications yet</h3>

                <p>
                  You haven't applied for any jobs yet.
                  Explore available opportunities and apply.
                </p>

                <Link to="/jobs" className="btn btn-primary">
                  Find jobs
                </Link>
              </div>
            )}

          {/* Actual applications from backend */}
          {!applicationsLoading &&
            !applicationsError &&
            applications.length > 0 && (
              <>
                {applications.slice(0, 5).map((application, index) => {
                  const job = application.job || {};

                  const title =
                    job.title ||
                    application.jobTitle ||
                    "Job title";

                  const company =
                    job.companyName ||
                    application.companyName ||
                    "Company";

                  const location =
                    job.location ||
                    application.location ||
                    "";

                  const status =
                    application.status ||
                    application.applicationStatus ||
                    "APPLIED";

                  const appliedDate =
                    application.appliedAt ||
                    application.createdAt;

                  return (
                    <div
                      className="application-row"
                      key={
                        application.id ||
                        application.applicationId ||
                        `${title}-${index}`
                      }
                    >
                      <div className="company-logo">
                        {company.charAt(0).toUpperCase()}
                      </div>

                      <div className="application-info">
                        <strong>{title}</strong>

                        <span>
                          {company}
                          {location ? ` · ${location}` : ""}
                        </span>

                        <small>
                          Applied:{" "}
                          {appliedDate
                            ? new Date(
                                appliedDate
                              ).toLocaleDateString()
                            : "Date unavailable"}
                        </small>
                      </div>

                      <span
                        className={`application-status ${getStatusClass(
                          status
                        )}`}
                      >
                        {getStatusLabel(status)}
                      </span>
                    </div>
                  );
                })}

                {applications.length > 5 && (
                  <p className="form-message">
                    Showing 5 of {applications.length} applications.
                  </p>
                )}
              </>
            )}
        </section>

        {/* Student profile section */}
        <aside className="panel profile-panel">
          {!showProfileForm ? (
            <>
              <div className="panel-heading">
                <div>
                  <h2>Profile strength</h2>
                  <p>Make your profile stand out.</p>
                </div>
              </div>

              <div className="profile-score">
                <strong>{profileStrength}%</strong>

                <span>
                  {profileStrength === 100
                    ? "Profile completed!"
                    : "Keep improving!"}
                </span>
              </div>

              <div className="visual-progress">
                <span
                  style={{ width: `${profileStrength}%` }}
                />
              </div>

              <ul className="profile-todo">
                <li>
                  {profile.phone ? "✓" : "○"} Phone number
                </li>

                <li>
                  {profile.college ? "✓" : "○"} College details
                </li>

                <li>
                  {profile.skills ? "✓" : "○"} Add your skills
                </li>

                <li>
                  {profile.bio ? "✓" : "○"} Add your bio
                </li>
              </ul>

              <button
                className="btn btn-outline btn-full"
                onClick={() => {
                  setMessage("");
                  setShowProfileForm(true);
                }}
              >
                Complete profile
              </button>

              {loading && (
                <p className="form-message">
                  Loading profile...
                </p>
              )}
            </>
          ) : (
            <>
              <div className="panel-heading">
                <div>
                  <h2>Complete your profile</h2>
                  <p>Add your professional information.</p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowProfileForm(false)}
                  aria-label="Close profile form"
                >
                  <X size={18} />
                </button>
              </div>

              <form
                className="profile-edit-form"
                onSubmit={handleSaveProfile}
              >
                <label>
                  Phone number

                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                  />
                </label>

                <label>
                  College

                  <input
                    type="text"
                    name="college"
                    value={profile.college}
                    onChange={handleChange}
                    placeholder="Enter college name"
                  />
                </label>

                <label>
                  Degree

                  <input
                    type="text"
                    name="degree"
                    value={profile.degree}
                    onChange={handleChange}
                    placeholder="B.Tech, B.Sc, MCA..."
                  />
                </label>

                <label>
                  Graduation year

                  <input
                    type="number"
                    name="graduationYear"
                    value={profile.graduationYear}
                    onChange={handleChange}
                    placeholder="2026"
                    min="2000"
                    max="2100"
                  />
                </label>

                <label>
                  Skills

                  <input
                    type="text"
                    name="skills"
                    value={profile.skills}
                    onChange={handleChange}
                    placeholder="Java, Spring Boot, React, SQL"
                  />
                </label>

                <label>
                  About you

                  <textarea
                    name="bio"
                    value={profile.bio}
                    onChange={handleChange}
                    placeholder="Write a short introduction..."
                    rows={4}
                  />
                </label>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save profile"}
                </button>

                <button
                  type="button"
                  className="btn btn-outline btn-full"
                  onClick={() => setShowProfileForm(false)}
                >
                  Cancel
                </button>
              </form>
            </>
          )}

          {message && (
            <p className="form-message">{message}</p>
          )}
        </aside>
      </div>
    </main>
  );
}
