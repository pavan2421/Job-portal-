
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Clock3,
  Bookmark,
  ArrowUpRight,
} from "lucide-react";

export default function JobCard({ job }) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="job-card">
      <div className="job-card-top">
        <div className="company-logo">
          {job.company.slice(0, 1)}
        </div>

        <button
          className={`icon-button ${saved ? "saved" : ""}`}
          onClick={() => setSaved(!saved)}
          aria-label="Save job"
        >
          <Bookmark
            size={18}
            fill={saved ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="job-heading">
        <div>
          {job.featured && (
            <span className="eyebrow-tag">FEATURED</span>
          )}

          <h3>{job.title}</h3>
          <p className="company-name">{job.company}</p>
        </div>
      </div>

      <div className="job-meta">
        <span>
          <MapPin size={15} />
          {job.location}
        </span>

        <span>
          <Clock3 size={15} />
          {job.type}
        </span>
      </div>

      <div className="skill-list">
        {job.skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      <div className="job-card-bottom">
        <div>
          <strong>{job.salary}</strong>
          <small>{job.posted}</small>
        </div>

        <Link
          to={`/jobs/${job.id}`}
          className="apply-link"
        >
          View job <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
