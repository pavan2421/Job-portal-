import "./PostJob.css";
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { BriefcaseBusiness, PlusCircle } from "lucide-react";
import api from "../services/api";

export default function PostJob() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    companyName: "",
    location: "",
    employmentType: "Full-time",
    salary: "",
    description: "",
    requiredSkills: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [createdJob, setCreatedJob] = useState(null);

  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setCreatedJob(null);

    if (!token) {
      navigate("/login");
      return;
    }

    if (user.role !== "RECRUITER") {
      setMessage("Only recruiters can post jobs.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/jobs", {
        title: form.title.trim(),
        companyName: form.companyName.trim(),
        location: form.location.trim(),
        employmentType: form.employmentType,
        salary: form.salary.trim(),
        description: form.description.trim(),
        requiredSkills: form.requiredSkills.trim(),
      });

      setCreatedJob(response.data);
      setMessage("Job posted successfully!");

      setForm({
        title: "",
        companyName: "",
        location: "",
        employmentType: "Full-time",
        salary: "",
        description: "",
        requiredSkills: "",
      });

    } catch (error) {
      console.error("Job posting error:", error);

      const data = error.response?.data;

      setMessage(
        data?.message ||
        data?.error ||
        "Unable to post job. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!token || user.role !== "RECRUITER") {
    return (
      <main className="container page-shell">
        <h2>Recruiter access required</h2>
        <p>Please log in using your recruiter account.</p>
        <Link to="/login" className="btn btn-primary">
          Login
        </Link>
      </main>
    );
  }

  return (
    <main className="container page-shell">

      <div className="page-title-row">
        <div>
          <span className="section-kicker">RECRUITER PORTAL</span>
          <h1>Post a New Job</h1>
          <p>Find talented candidates for your company.</p>
        </div>

        <BriefcaseBusiness size={35} />
      </div>

      <form className="job-post-form" onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Job Title *</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Java Full Stack Developer"
            maxLength={180}
            required
          />
        </div>

        <div className="form-group">
          <label>Company Name *</label>
          <input
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            placeholder="TechNova"
            maxLength={150}
            required
          />
        </div>

        <div className="form-group">
          <label>Job Location *</label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Hyderabad"
            maxLength={150}
            required
          />
        </div>

        <div className="form-group">
          <label>Employment Type *</label>
          <select
            name="employmentType"
            value={form.employmentType}
            onChange={handleChange}
            required
          >
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Fresher">Fresher</option>
            <option value="Contract">Contract</option>
          </select>
        </div>

        <div className="form-group">
          <label>Salary</label>
          <input
            name="salary"
            value={form.salary}
            onChange={handleChange}
            placeholder="6-9 LPA"
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label>Required Skills *</label>
          <input
            name="requiredSkills"
            value={form.requiredSkills}
            onChange={handleChange}
            placeholder="Java, Spring Boot, React, MySQL"
            maxLength={1000}
            required
          />
          <small>Separate skills using commas.</small>
        </div>

        <div className="form-group full-width">
          <label>Job Description *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the responsibilities, qualifications and requirements..."
            rows={7}
            maxLength={2500}
            required
          />
        </div>

        {message && (
          <p className="form-message full-width" role="status">
            {message}
          </p>
        )}

        <div className="full-width form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            <PlusCircle size={18} />
            {loading ? "Posting..." : "Publish Job"}
          </button>
        </div>

        {createdJob && (
          <div className="full-width">
            <p>
              Your job has been saved with database ID: {createdJob.id}
            </p>
            <Link
              to={`/jobs/${createdJob.id}`}
              className="btn btn-outline"
            >
              View Posted Job
            </Link>
          </div>
        )}

      </form>
    </main>
  );
}
