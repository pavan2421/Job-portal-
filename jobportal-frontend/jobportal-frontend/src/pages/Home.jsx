import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, Building2, Users, Sparkles, CheckCircle2, TrendingUp, FileText } from "lucide-react";
import JobCard from "../components/JobCard";
import { jobs } from "../data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill"><Sparkles size={14} /> Your career journey starts here</span>
            <h1>Find work that<br /><span>moves you forward.</span></h1>
            <p className="hero-text">Discover opportunities, showcase your skills, and take the next step in your career with one connected platform.</p>
            <form className="hero-search" action="/jobs">
              <Search size={20} />
              <input name="q" placeholder="Job title, skill or company" aria-label="Search jobs" />
              <button className="btn btn-primary" type="submit">Search jobs</button>
            </form>
            <div className="hero-note"><CheckCircle2 size={16} /> Opportunities for students, freshers and professionals</div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div><div className="visual-orbit orbit-two"></div>
            <div className="visual-main-card">
              <div className="visual-card-head"><span className="mini-icon"><TrendingUp size={18}/></span><span className="status-dot">● Live opportunities</span></div>
              <p className="visual-label">Your next opportunity</p>
              <h3>Build a career<br/>you’re excited about.</h3>
              <div className="visual-progress"><span></span></div>
              <div className="visual-foot"><span>Profile strength</span><strong>85%</strong></div>
            </div>
            <div className="floating-card float-top"><span className="float-icon"><FileText size={17}/></span><div><strong>Profile viewed</strong><small>A recruiter viewed your profile</small></div></div>
            <div className="floating-card float-bottom"><span className="float-icon green"><CheckCircle2 size={18}/></span><div><strong>Application sent!</strong><small>Your journey is in motion</small></div></div>
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          <div><strong>1,200+</strong><span>Active opportunities</span></div>
          <div><strong>350+</strong><span>Partner companies</span></div>
          <div><strong>8,000+</strong><span>Student profiles</span></div>
          <div><strong>92%</strong><span>Profile completion goal</span></div>
        </div>
        <p className="demo-note">Illustrative demo statistics — replace with live platform data.</p>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div><span className="section-kicker">EXPLORE OPPORTUNITIES</span><h2>Roles worth a closer look</h2><p>Find a role that matches your skills and ambitions.</p></div>
          <Link to="/jobs" className="text-link">Browse all jobs <ArrowRight size={17}/></Link>
        </div>
        <div className="jobs-grid">{jobs.slice(0, 3).map(job => <JobCard key={job.id} job={job}/>)}</div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="container">
          <div className="center-heading"><span className="section-kicker">SIMPLE BY DESIGN</span><h2>Your next step, made simpler</h2><p>Everything you need to move from searching to getting hired.</p></div>
          <div className="steps-grid">
            <div className="step-card"><span className="step-number">01</span><div className="step-icon"><Users/></div><h3>Create your profile</h3><p>Showcase your education, skills, projects and experience in one place.</p></div>
            <div className="step-card"><span className="step-number">02</span><div className="step-icon"><Search/></div><h3>Discover relevant jobs</h3><p>Explore opportunities and find roles that fit your career goals.</p></div>
            <div className="step-card"><span className="step-number">03</span><div className="step-icon"><Building2/></div><h3>Apply and get noticed</h3><p>Track applications and connect with recruiters through one platform.</p></div>
          </div>
        </div>
      </section>

      <section className="cta-section container">
        <div><span className="section-kicker">READY WHEN YOU ARE</span><h2>Your next chapter could start today.</h2><p>Create your profile and explore opportunities built around your goals.</p></div>
        <Link to="/register" className="btn btn-light">Create free account <ArrowRight size={17}/></Link>
      </section>
    </>
  );
}
