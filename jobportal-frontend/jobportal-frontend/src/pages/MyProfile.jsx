
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Phone,
  GraduationCap,
  CalendarDays,
  Code2,
  FileText,
  Pencil,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";
import "./MyProfile.css";

const emptyProfile = {
  phone: "",
  college: "",
  degree: "",
  graduationYear: "",
  skills: "",
  bio: "",
};

export default function MyProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const storedUser = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/students/me/profile");

        setProfile({
          ...emptyProfile,
          ...response.data,
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your profile. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const skills = profile.skills
    ? profile.skills.split(",").map((skill) => skill.trim()).filter(Boolean)
    : [];

  const fields = [
    profile.phone,
    profile.college,
    profile.degree,
    profile.graduationYear,
    profile.skills,
    profile.bio,
  ];

  const completed = fields.filter(
    (value) => value !== "" && value !== null && value !== undefined
  ).length;

  const percentage = Math.round((completed / fields.length) * 100);

  const fullName = storedUser.fullName || "Student";
  const email = storedUser.email || "Email not available";
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (loading) {
    return (
      <main className="my-profile-page">
        <div className="profile-loading">
          <RefreshCw className="loading-icon" size={28} />
          <p>Loading your profile...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="my-profile-page">
      <div className="my-profile-container">

        <Link to="/student/dashboard" className="profile-back-link">
          <ArrowLeft size={17} />
          Back to dashboard
        </Link>

        {error && (
          <div className="profile-error">
            {error}
          </div>
        )}

        <section className="profile-hero">
          <div className="profile-hero-content">
            <div className="profile-avatar">
              {initials || <UserRound size={38} />}
            </div>

            <div className="profile-identity">
              <span className="profile-eyebrow">
                STUDENT PROFILE
              </span>

              <h1>{fullName}</h1>

              <p>
                <Mail size={16} />
                {email}
              </p>

              <span className="profile-role">
                <GraduationCap size={15} />
                Student / Job Seeker
              </span>
            </div>
          </div>

          <button
            className="profile-edit-button"
            onClick={() => navigate("/student/dashboard")}
          >
            <Pencil size={16} />
            Edit profile
          </button>
        </section>

        <section className="profile-progress-card">
          <div>
            <span className="profile-section-label">
              PROFILE COMPLETION
            </span>
            <h2>{percentage}% completed</h2>
            <p>
              Complete your information to make your profile stand out
              to recruiters.
            </p>
          </div>

          <div
            className="profile-progress-circle"
            style={{ "--progress": `${percentage}%` }}
          >
            <div>
              <strong>{percentage}%</strong>
            </div>
          </div>
        </section>

        <div className="profile-details-grid">

          <section className="profile-detail-card">
            <div className="profile-card-heading">
              <span className="profile-card-icon">
                <UserRound size={20} />
              </span>
              <div>
                <h2>Personal information</h2>
                <p>Your contact details</p>
              </div>
            </div>

            <div className="profile-detail-item">
              <span><UserRound size={17} /> Full name</span>
              <strong>{fullName}</strong>
            </div>

            <div className="profile-detail-item">
              <span><Mail size={17} /> Email address</span>
              <strong>{email}</strong>
            </div>

            <div className="profile-detail-item">
              <span><Phone size={17} /> Phone number</span>
              <strong>{profile.phone || "Not added yet"}</strong>
            </div>
          </section>

          <section className="profile-detail-card">
            <div className="profile-card-heading">
              <span className="profile-card-icon purple-icon">
                <GraduationCap size={21} />
              </span>
              <div>
                <h2>Education</h2>
                <p>Your academic background</p>
              </div>
            </div>

            <div className="profile-detail-item">
              <span><GraduationCap size={17} /> College</span>
              <strong>{profile.college || "Not added yet"}</strong>
            </div>

            <div className="profile-detail-item">
              <span><FileText size={17} /> Degree</span>
              <strong>{profile.degree || "Not added yet"}</strong>
            </div>

            <div className="profile-detail-item">
              <span><CalendarDays size={17} /> Graduation year</span>
              <strong>{profile.graduationYear || "Not added yet"}</strong>
            </div>
          </section>

          <section className="profile-detail-card profile-skills-card">
            <div className="profile-card-heading">
              <span className="profile-card-icon green-icon">
                <Code2 size={20} />
              </span>
              <div>
                <h2>Technical skills</h2>
                <p>Your professional skill set</p>
              </div>
            </div>

            {skills.length > 0 ? (
              <div className="profile-skill-list">
                {skills.map((skill, index) => (
                  <span className="profile-skill-tag" key={`${skill}-${index}`}>
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="profile-empty">
                No skills added yet. Add your skills to showcase your
                technical knowledge.
              </p>
            )}
          </section>

          <section className="profile-detail-card profile-bio-card">
            <div className="profile-card-heading">
              <span className="profile-card-icon orange-icon">
                <FileText size={20} />
              </span>
              <div>
                <h2>About me</h2>
                <p>Your professional introduction</p>
              </div>
            </div>

            <p className="profile-bio-text">
              {profile.bio || "You haven't added your professional introduction yet."}
            </p>
          </section>

        </div>

        <div className="profile-bottom-action">
          <div>
            <h3>Want to update your information?</h3>
            <p>Keep your profile accurate and up to date.</p>
          </div>

          <button
            className="profile-edit-button"
            onClick={() => navigate("/student/dashboard")}
          >
            <Pencil size={16} />
            Edit my profile
          </button>
        </div>

      </div>
    </main>
  );
}
