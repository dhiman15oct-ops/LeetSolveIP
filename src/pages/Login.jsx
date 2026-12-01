
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import "./Login.css";

import {
  Code2,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Braces,
  Terminal,
} from "lucide-react";

function Login() {
  const location = useLocation();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(
    location.state?.signupMessage || ""
  );

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5003/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setSuccess("Login successful! Welcome to LeetSolveAI.");

      navigate("/dashboard");

    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <section className="login-left">
        <div className="login-logo">
          <div className="logo-icon">
            <Code2 size={25} />
          </div>
          <h2>LeetSolve<span>AI</span></h2>
        </div>

        <div className="login-hero">
          <div className="hero-badge">
            <span className="online-dot"></span>
            YOUR CODING JOURNEY STARTS HERE
          </div>

          <h1>
            Master DSA.
            <br />
            <span>Ace Coding.</span>
            <br />
            Crack Interviews.
          </h1>

          <p>
            Practice coding problems, improve your problem-solving
            skills, and prepare yourself for technical interviews
            with LeetSolveAI.
          </p>

          <div className="coding-visual">
            <div className="visual-top">
              <div className="window-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>solution.js</span>
              <Terminal size={17} />
            </div>

            <div className="code-content">
              <p><span>01</span> <span className="code-purple">function</span> <span className="code-blue">solveProblem</span>() {"{"}</p>
              <p><span>02</span> &nbsp; <span className="code-purple">const</span> skills = <span className="code-green">"Practice"</span>;</p>
              <p><span>03</span> &nbsp; <span className="code-purple">return</span> <span className="code-green">"Success"</span>;</p>
              <p><span>04</span> {"}"}</p>
              <p><span>05</span></p>
              <p><span>06</span> <span className="code-blue">solveProblem</span>(); <span className="cursor">|</span></p>
            </div>
          </div>

          <div className="hero-bottom">
            <div>
              <Braces size={19} />
              <span>Practice Smart</span>
            </div>
            <div>
              <ShieldCheck size={19} />
              <span>Prepare Better</span>
            </div>
          </div>
        </div>

        <div className="login-left-footer">
          © 2026 LeetSolveAI. All rights reserved.
        </div>
      </section>

      <section className="login-right">
        <div className="login-card">
          <div className="mobile-logo">
            <Code2 size={25} />
            <h2>LeetSolve<span>AI</span></h2>
          </div>

          <div className="card-heading">
            <span className="welcome-tag">WELCOME BACK</span>
            <h2>Welcome Back, Coder!</h2>
            <p>Login to continue your coding journey.</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="login-input">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail size={19} />
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="login-input">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock size={19} />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="forgot-password">
              <a href="#forgot">Forgot Password?</a>
            </div>

            {error && (
              <p style={{ color: "#ff6b6b", fontSize: "14px", marginTop: "10px" }}>
                {error}
              </p>
            )}

            {success && (
              <p style={{ color: "#4ade80", fontSize: "14px", marginTop: "10px" }}>
                {success}
              </p>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login to Account"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="signup-link">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </div>

          <div className="secure-text">
            <ShieldCheck size={16} />
            Your account is protected and secure
          </div>
        </div>
      </section>
    </div>
  );
}

export default Login;
