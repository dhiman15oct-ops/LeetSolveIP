
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Code2,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
} from "lucide-react";

import "../styles/AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5003/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const contentType = response.headers.get("content-type");

      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(
          "Server returned an invalid response. Check backend port 5003."
        );
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Invalid admin credentials");
      }

      if (!data.token || !data.admin) {
        throw new Error("Admin login response is incomplete.");
      }

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("admin", JSON.stringify(data.admin));

      navigate("/admin-dashboard");

    } catch (err) {
      setError(err.message || "Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      {/* Left Section */}
      <section className="admin-login-left">
        <div className="admin-login-logo">
          <div className="admin-login-logo-icon">
            <Code2 size={25} />
          </div>
          <h2>LeetSolve<span>AI</span></h2>
        </div>

        <div className="admin-login-hero">
          <span className="admin-login-tag">
            <ShieldCheck size={15} />
            SECURE ADMINISTRATION
          </span>

          <h1>
            Manage Better.
            <br />
            <span>Monitor Smarter.</span>
            <br />
            Stay in Control.
          </h1>

          <p>
            Access the LeetSolveAI administration panel
            to manage users, monitor login activity,
            review complaints and manage your platform.
          </p>

          <div className="admin-login-features">
            <div>
              <ShieldCheck size={19} />
              <span>Secure admin access</span>
            </div>

            <div>
              <ShieldCheck size={19} />
              <span>Monitor platform activity</span>
            </div>

            <div>
              <ShieldCheck size={19} />
              <span>Manage your website</span>
            </div>
          </div>
        </div>

        <div className="admin-login-footer">
          © 2026 LeetSolveAI. All rights reserved.
        </div>
      </section>

      {/* Right Section */}
      <section className="admin-login-right">
        <div className="admin-login-card">
          <div className="admin-login-card-icon">
            <ShieldCheck size={30} />
          </div>

          <div className="admin-login-heading">
            <span>ADMINISTRATOR ACCESS</span>
            <h2>Admin Login</h2>
            <p>Sign in to access your administration dashboard.</p>
          </div>

          <form onSubmit={handleAdminLogin}>
            <div className="admin-login-input-group">
              <label>Admin Email Address</label>

              <div className="admin-login-input-box">
                <Mail size={19} />

                <input
                  type="email"
                  placeholder="Enter your admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="admin-login-input-group">
              <label>Password</label>

              <div className="admin-login-input-box">
                <Lock size={19} />

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="admin-login-error">{error}</p>
            )}

            <button
              type="submit"
              className="admin-login-button"
              disabled={loading}
            >
              {loading ? "Verifying Admin..." : "Login as Admin"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          <div className="admin-login-security">
            <ShieldCheck size={16} />
            Only authorized administrators can access this panel.
          </div>

          <div className="admin-login-back">
            <Link to="/login">← Back to User Login</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdminLogin;
