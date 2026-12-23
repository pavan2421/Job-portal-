
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Users,
  UserCheck,
  Plus,
  MapPin,
  ArrowUpRight,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";
import "./RecruiterDashboard.css";

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [jobsResponse, applicationsResponse] =
        await Promise.all([
          api.get("/jobs/recruiter/me"),
          api.get("/applications/recruiter"),
        ]);

      setJobs(
        Array.isArray(jobsResponse.data)
          ? jobsResponse.data
          : []
      );

      setApplications(
        Array.isArray(applicationsResponse.data)
          ? applicationsResponse.data
          : applicationsResponse.data?.content || []
      );
    } catch (err) {
      console.error("Recruiter dashboard error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load recruiter dashboard. Please check your login and backend APIs."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const shortlisted = applications.filter(
    (app) =>
      app.status?.toUpperCase() === "SHORTLISTED"
  ).length;

  const hired = applications.filter(
    (app) =>
      app.status?.toUpperCase() === "HIRED"
  ).length;

  return (
    <main className="recruiter-dashboard container">
      <div className="recruiter-welcome">
        <div>
          <span className="section-kicker">
            RECRUITER WORKSPACE
          </span>

          <h1>Recruiter Dashboard</h1>

          <p>
            Manage your job postings and track candidates
            from one place.
          </p>
        </div>

        <Link
          to="/recruiter/jobs/new"
          className="btn btn-primary"
        >
          <Plus size={18} />
          Post a Job
        </Link>
      </div>

      {error && (
        <div className="recruiter-error">
          <p>{error}</p>

          <button
            className="btn btn-outline"
            onClick={loadDashboard}
          >
            <RefreshCw size={16} />
            Retry
          </button>
        </div>
      )}

      <div className="recruiter-stats">
        <div className="recruiter-stat">
          <span className="recruiter-stat-icon">
            <BriefcaseBusiness />
          </span>
          <div>
            <strong>
              {loading ? "..." : jobs.length}
            </strong>
            <small>Jobs posted</small>
          </div>
        </div>

        <div className="recruiter-stat">
          <span className="recruiter-stat-icon purple">
            <Users />
          </span>
          <div>
            <strong>
              {loading ? "..." : applications.length}
            </strong>
            <small>Total applicants</small>
          </div>
        </div>

        <div className="recruiter-stat">
          <span className="recruiter-stat-icon green">
            <UserCheck />
          </span>
          <div>
            <strong>
              {loading ? "..." : shortlisted}
            </strong>
            <small>Shortlisted</small>
          </div>
        </div>

        <div className="recruiter-stat">
          <span className="recruiter-stat-icon orange">
            <UserCheck />
          </span>
          <div>
            <strong>
              {loading ? "..." : hired}
            </strong>
            <small>Hired</small>
          </div>
        </div>
      </div>

      <section className="recruiter-panel">
        <div className="recruiter-panel-heading">
          <div>
            <h2>Your job postings</h2>
            <p>Manage the jobs published by your company.</p>
          </div>

          <button
            className="btn btn-outline"
            onClick={loadDashboard}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {loading ? (
          <p>Loading your jobs...</p>
        ) : jobs.length === 0 ? (
          <div className="recruiter-empty">
            <BriefcaseBusiness size={38} />
            <h3>No jobs posted yet</h3>
            <p>
              Create your first job posting to start receiving
              applications.
            </p>

            <Link
              to="/recruiter/jobs/new"
              className="btn btn-primary"
            >
              <Plus size={17} />
              Post your first job
            </Link>
          </div>
        ) : (
          <div className="recruiter-job-list">
            {jobs.map((job) => {
              const jobApplicants = applications.filter(
                (app) =>
                  String(app.job?.id ?? app.jobId) ===
                  String(job.id)
              ).length;

              return (
                <article
                  className="recruiter-job-card"
                  key={job.id}
                >
                  <div className="recruiter-job-info">
                    <h3>{job.title}</h3>

                    <p>{job.companyName}</p>

                    <div className="recruiter-job-meta">
                      <span>
                        <MapPin size={15} />
                        {job.location}
                      </span>

                      <span>
                        {job.employmentType}
                      </span>

                      <span>
                        {job.salary || "Salary not specified"}
                      </span>
                    </div>
                  </div>

                  <div className="recruiter-job-actions">
                    <span className="applicant-count">
                      <Users size={16} />
                      {jobApplicants} applicants
                    </span>

                    <Link
                      to={`/jobs/${job.id}`}
                      className="text-link"
                    >
                      View job <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
