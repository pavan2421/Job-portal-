
import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  BriefcaseBusiness,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import api from "../services/api";

function getErrorMessage(error) {
  return (
    error.response?.data?.message ||
    error.response?.data?.error ||
    error.message ||
    "Something went wrong. Please try again."
  );
}

export function Login() {
  const [show, setShow] = useState(false);
  const [role, setRole] = useState("STUDENT");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const loginData = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    try {
      const response = await api.post("/auth/login", loginData);
      const data = response.data;

      // Check the actual account role returned by the backend.
      if (data.role !== role) {
        setMessage(
          `This account is registered as ${data.role}. Please select the correct role.`
        );
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      setMessage("Login successful!");

      if (data.role === "STUDENT") {
        navigate(location.state?.from || "/student/dashboard");
      } else if (data.role === "RECRUITER") {
        navigate("/jobs");
      } else if (data.role === "ADMIN") {
        navigate("/");
      }
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-layout">
      <div className="auth-aside">
        <Link to="/" className="brand brand-white">
          <span className="brand-mark">
            <BriefcaseBusiness size={19} />
          </span>
          Career<span>Bridge</span>
        </Link>

        <div>
          <span className="pill pill-dark">
            <Sparkles size={14} /> Make your next move
          </span>

          <h1>Opportunity meets preparation.</h1>

          <p>
            Sign in to manage your profile, applications and career progress.
          </p>
        </div>

        <small>CAREERBRIDGE · YOUR CAREER, CONNECTED</small>
      </div>

      <div className="auth-main">
        <form className="auth-card" onSubmit={submit}>
          <span className="section-kicker">WELCOME BACK</span>

          <h2>Log in to your account</h2>

          <p className="muted">Enter your details to continue.</p>

          <label>
            Email address
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password

            <div className="password-wrap">
              <input
                type={show ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                required
                minLength={6}
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label="Toggle password visibility"
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>

          <label>
            Sign in as

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="STUDENT">Student / Job seeker</option>
              <option value="RECRUITER">Recruiter</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </label>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>

          {message && (
            <p className="form-message">{message}</p>
          )}

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Create one</Link>
          </p>
        </form>
      </div>
    </main>
  );
}

export function Register() {
  const [role, setRole] = useState("STUDENT");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const registerData = {
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      password: formData.get("password"),
      role: role,
    };

    try {
      const response = await api.post(
        "/auth/register",
        registerData
      );

      const data = response.data;

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      setMessage("Registration successful!");

     if (response.data.role === "STUDENT") {
  navigate("/student/dashboard");
} else if (response.data.role === "RECRUITER") {
  navigate("/recruiter/dashboard");
} else {
  navigate("/");
}
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-layout">
      <div className="auth-aside">
        <Link to="/" className="brand brand-white">
          <span className="brand-mark">
            <BriefcaseBusiness size={19} />
          </span>
          Career<span>Bridge</span>
        </Link>

        <div>
          <span className="pill pill-dark">
            <Sparkles size={14} /> Start with a strong profile
          </span>

          <h1>Make room for what's next.</h1>

          <p>
            Join a growing community of students, professionals and recruiters.
          </p>
        </div>

        <small>CAREERBRIDGE · YOUR CAREER, CONNECTED</small>
      </div>

      <div className="auth-main">
        <form className="auth-card" onSubmit={submit}>
          <span className="section-kicker">GET STARTED</span>

          <h2>Create your account</h2>

          <p className="muted">
            A few details to get your journey started.
          </p>

          <label>
            Full name
            <input
              type="text"
              name="fullName"
              placeholder="Your full name"
              required
            />
          </label>

          <label>
            Email address
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              name="password"
              placeholder="At least 6 characters"
              minLength={6}
              required
            />
          </label>

          <label>
            I am a

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="STUDENT">Student / Job seeker</option>
              <option value="RECRUITER">Recruiter</option>
            </select>
          </label>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={loading}
          >
            {loading ? "Creating account..." : "Create account"}
          </button>

          {message && (
            <p className="form-message">{message}</p>
          )}

          <p className="auth-switch">
            Already registered?{" "}
            <Link to="/login">Log in</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
