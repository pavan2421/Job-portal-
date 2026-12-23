
import React, { useEffect, useState } from "react";
import {
  Link,
  useParams,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  MapPin,
  Clock3,
  BriefcaseBusiness,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";

import api from "../services/api";
import "./JobDetails.css";

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch the selected job from MySQL
  useEffect(() => {
    const fetchJob = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/jobs/${id}`);
        const data = response.data;

        setJob({
          id: data.id,
          title: data.title,
          company: data.companyName,
          location: data.location,
          type: data.employmentType,
          salary: data.salary,
          description: data.description,
          skills: data.requiredSkills
            ? data.requiredSkills.split(",").map((skill) => skill.trim())
            : [],
        });
      } catch (error) {
        console.error("Unable to load job:", error);
        setMessage(
          error.response?.status === 404
            ? "This job does not exist or is no longer active."
            : "Unable to load job details. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  // Apply for the selected job
  const handleApply = async () => {
    setMessage("");

    const token = localStorage.getItem("token");

    let user = {};

    try {
      user = JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
      user = {};
    }

    if (!token) {
      navigate("/login", {
        state: { from: location.pathname },
      });
      return;
    }

    if (user.role !== "STUDENT") {
      setMessage("Only student accounts can apply for jobs.");
      return;
    }

    try {
      setApplying(true);

      await api.post(`/applications/jobs/${job.id}`);

      setMessage("Application submitted successfully!");
    } catch (error) {
      console.error("Application error:", error);

      const status = error.response?.status;
      const data = error.response?.data;

      if (status === 409) {
        setMessage("You have already applied for this job.");
      } else if (status === 404) {
        setMessage("Job not found. Please refresh the jobs page.");
      } else if (status === 401 || status === 403) {
        setMessage("Your session may have expired. Please log in again.");
      } else {
        setMessage(
          data?.message ||
          data?.error ||
          "Unable to submit application. Please try again."
        );
      }
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <main className="job-details-page container">
        <h2>Loading job details...</h2>
      </main>
    );
  }

  if (!job) {
    return (
      <main className="job-details-page container">
        <h2>{message || "Job not found"}</h2>

        <Link to="/jobs" className="btn btn-primary">
          Back to Jobs
        </Link>
      </main>
    );
  }

  return (
    <main className="job-details-page container">

      <Link to="/jobs" className="back-jobs">
        <ArrowLeft size={17} /> Back to Jobs
      </Link>

      <section className="job-details-card">

        <div className="details-company">
          <div className="details-logo">
            {job.company?.charAt(0) || "C"}
          </div>

          <div>
            <span className="section-kicker">
              JOB OPPORTUNITY
            </span>

            <h1>{job.title}</h1>
            <p>{job.company}</p>
          </div>
        </div>

        <div className="details-meta">
          <span>
            <MapPin size={17} /> {job.location}
          </span>

          <span>
            <Clock3 size={17} /> {job.type}
          </span>

          <span>
            <BriefcaseBusiness size={17} /> {job.salary || "Not disclosed"}
          </span>
        </div>

        <hr />

        <section className="details-section">
          <h2>Job Description</h2>

          <p className="job-description">
            {job.description || "No description provided."}
          </p>
        </section>

        <section className="details-section">
          <h2>Required Skills</h2>

          <div className="details-skills">
            {job.skills.map((skill) => (
              <span key={skill}>
                <CheckCircle size={15} />
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="details-section">
          <h2>Employment Information</h2>

          <p>
            <strong>Employment Type:</strong> {job.type}
          </p>

          <p>
            <strong>Location:</strong> {job.location}
          </p>

          <p>
            <strong>Salary:</strong> {job.salary || "Not disclosed"}
          </p>
        </section>

        <div className="details-apply">
          <div>
            <strong>{job.salary || "Salary not disclosed"}</strong>
            <p>Interested in this opportunity?</p>
          </div>

          <button
            onClick={handleApply}
            className="btn btn-primary"
            disabled={applying}
          >
            {applying ? "Applying..." : "Apply Now"}
          </button>
        </div>

        {message && (
          <p className="form-message" role="status">
            {message}
          </p>
        )}

        {message === "Application submitted successfully!" && (
          <Link
            to="/student/applications"
            className="back-jobs"
          >
            View My Applications
          </Link>
        )}

      </section>
    </main>
  );
}
