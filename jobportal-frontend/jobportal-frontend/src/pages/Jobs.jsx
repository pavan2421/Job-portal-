
import React, { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import JobCard from "../components/JobCard";
import api from "../services/api";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState(
    new URLSearchParams(window.location.search).get("q") || ""
  );
  const [type, setType] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch jobs from MySQL through Spring Boot
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/jobs");

        // Convert backend fields into the format JobCard expects
        const formattedJobs = response.data.map((job) => ({
          id: job.id,
          title: job.title,
          company: job.companyName,
          location: job.location,
          type: job.employmentType,
          salary: job.salary,
          description: job.description,
          skills: job.requiredSkills
            ? job.requiredSkills.split(",").map((skill) => skill.trim())
            : [],
        }));

        setJobs(formattedJobs);
      } catch (err) {
        console.error("Unable to fetch jobs:", err);
        setError("Unable to load jobs. Please check whether the backend is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Search and filter jobs
  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const text = `${job.title} ${job.company} ${job.location} ${job.skills.join(" ")}`.toLowerCase();

      return (
        text.includes(query.toLowerCase()) &&
        (type === "All" || job.type === type)
      );
    });
  }, [jobs, query, type]);

  return (
    <main className="page-shell container">

      <div className="page-title-row">
        <div>
          <span className="section-kicker">CAREER OPPORTUNITIES</span>
          <h1>Find your next role</h1>
          <p>Explore roles from companies looking for people like you.</p>
        </div>

        <span className="result-count">
          {filtered.length} jobs found
        </span>
      </div>

      <div className="filter-bar">
        <div className="filter-search">
          <Search size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, company or skill"
          />
        </div>

        <div className="filter-select">
          <SlidersHorizontal size={17} />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option>All</option>
            <option>Full-time</option>
            <option>Fresher</option>
            <option>Internship</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="empty-state">
          <h3>Loading jobs...</h3>
        </div>
      ) : error ? (
        <div className="empty-state">
          <h3>{error}</h3>
          <button
            className="btn btn-outline"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      ) : filtered.length > 0 ? (
        <div className="jobs-grid">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Search size={30} />
          <h3>No matching jobs</h3>
          <p>Try another keyword or change the job type filter.</p>

          <button
            className="btn btn-outline"
            onClick={() => {
              setQuery("");
              setType("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}

    </main>
  );
}
