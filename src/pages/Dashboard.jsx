
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound, MessageSquare, Info, LogOut, Code2,
  Menu, X, Mail, ShieldCheck, Send, ArrowUpRight
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [complaintMessage, setComplaintMessage] = useState("");
  const [complaintError, setComplaintError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const firstName = user.fullName?.split(" ")[0] || "User";

  const menuItems = [
    { id: "profile", label: "My Profile", icon: UserRound },
    { id: "complaints", label: "Complaints", icon: MessageSquare },
    { id: "about", label: "About Us", icon: Info },
  ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // SUBMIT COMPLAINT TO BACKEND
  const submitComplaint = async (e) => {
    e.preventDefault();

    setComplaintMessage("");
    setComplaintError("");

    const token = localStorage.getItem("token");

    if (!token) {
      setComplaintError("Please login again to submit your complaint.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(
        "http://localhost:5003/api/complaints",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            subject,
            description,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit complaint.");
      }

      setComplaintMessage(
        "Your complaint has been submitted successfully!"
      );

      setSubject("");
      setDescription("");

    } catch (error) {
      console.error("Complaint submission error:", error);
      setComplaintError(error.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const pageTitle =
    activeTab === "home"
      ? "Dashboard"
      : menuItems.find((item) => item.id === activeTab)?.label;

  return (
    <div className="user-dashboard">

      {/* Sidebar */}
      <aside className={`user-sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>

        <div className="user-brand">
          <div className="brand-icon">
            <Code2 size={23} />
          </div>
          <div className="brand-text">
            <h2>LeetSolve<span>AI</span></h2>
            <p>CODING PLATFORM</p>
          </div>
          <button className="close-sidebar" onClick={() => setSidebarOpen(false)}>
            <X size={21} />
          </button>
        </div>

        <div className="sidebar-section-label">WORKSPACE</div>

        <button
          className={`user-nav-item ${activeTab === "home" ? "active" : ""}`}
          onClick={() => {
            setActiveTab("home");
            setSidebarOpen(false);
          }}
        >
          <Code2 size={19} />
          <span>Dashboard</span>
        </button>

        <div className="sidebar-section-label">ACCOUNT</div>

        <nav className="user-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`user-nav-item ${activeTab === item.id ? "active" : ""}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                  setComplaintMessage("");
                  setComplaintError("");
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user-info">
            <div className="sidebar-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user.fullName || "User"}</strong>
              <span>Registered User</span>
            </div>
          </div>

          <button className="user-logout" onClick={logout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <main className="user-main">

        <header className="user-topbar">
          <div className="topbar-left">
            <button className="menu-toggle" onClick={() => setSidebarOpen(true)}>
              <Menu size={23} />
            </button>
            <div>
              <div className="breadcrumb">LEETSOLVEAI / {pageTitle?.toUpperCase()}</div>
              <h3>{pageTitle}</h3>
            </div>
          </div>

          <div className="user-top-profile">
            <div className="top-profile-info">
              <strong>{user.fullName || "User"}</strong>
              <span>Student Account</span>
            </div>
            <div className="user-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="dashboard-content">

          {/* HOME */}
          {activeTab === "home" && (
            <>
              <section className="welcome-banner">
                <div className="welcome-content">
                  <span className="welcome-eyebrow">YOUR PERSONAL WORKSPACE</span>
                  <h1>Welcome back, {firstName}!</h1>
                  <p>
                    Manage your account, submit complaints and
                    learn more about the LeetSolveAI platform.
                  </p>
                </div>
                <div className="welcome-decoration">
                  <Code2 size={82} strokeWidth={1.2} />
                </div>
              </section>

              <div className="section-heading">
                <div>
                  <h2>Quick Access</h2>
                  <p>Select a section to get started.</p>
                </div>
              </div>

              <div className="user-home-cards">

                <button
                  className="user-home-card"
                  onClick={() => setActiveTab("profile")}
                >
                  <div className="home-card-top">
                    <div className="home-card-icon profile-card-icon">
                      <UserRound size={25} />
                    </div>
                    <ArrowUpRight size={20} className="card-arrow" />
                  </div>
                  <h2>My Profile</h2>
                  <p>View your personal information and account details.</p>
                  <span className="card-link">View profile <ArrowUpRight size={15} /></span>
                </button>

                <button
                  className="user-home-card"
                  onClick={() => setActiveTab("complaints")}
                >
                  <div className="home-card-top">
                    <div className="home-card-icon complaint-card-icon">
                      <MessageSquare size={25} />
                    </div>
                    <ArrowUpRight size={20} className="card-arrow" />
                  </div>
                  <h2>Complaints</h2>
                  <p>Share your concerns or report any platform-related issue.</p>
                  <span className="card-link">Submit complaint <ArrowUpRight size={15} /></span>
                </button>

                <button
                  className="user-home-card"
                  onClick={() => setActiveTab("about")}
                >
                  <div className="home-card-top">
                    <div className="home-card-icon about-card-icon">
                      <Info size={25} />
                    </div>
                    <ArrowUpRight size={20} className="card-arrow" />
                  </div>
                  <h2>About Us</h2>
                  <p>Discover our platform and meet the development team.</p>
                  <span className="card-link">Meet the team <ArrowUpRight size={15} /></span>
                </button>

              </div>
            </>
          )}

          {/* PROFILE */}
          {activeTab === "profile" && (
            <section>
              <div className="page-intro">
                <span className="page-eyebrow">ACCOUNT INFORMATION</span>
                <h1>My Profile</h1>
                <p>View your personal account information.</p>
              </div>

              <div className="profile-card">
                <div className="profile-banner">
                  <div className="profile-banner-pattern"></div>
                  <div className="profile-avatar">
                    {firstName.charAt(0).toUpperCase()}
                  </div>
                </div>

                <div className="profile-name">
                  <div>
                    <h2>{user.fullName || "User"}</h2>
                    <span className="verified-label">
                      <ShieldCheck size={15} /> Registered User
                    </span>
                  </div>
                </div>

                <div className="profile-details">
                  <div className="detail-item">
                    <div className="detail-icon"><UserRound size={20} /></div>
                    <div>
                      <span>Full Name</span>
                      <strong>{user.fullName || "Not available"}</strong>
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-icon"><Mail size={20} /></div>
                    <div>
                      <span>Email Address</span>
                      <strong>{user.email || "Not available"}</strong>
                    </div>
                  </div>

                  <div className="detail-item">
                    <div className="detail-icon"><ShieldCheck size={20} /></div>
                    <div>
                      <span>User ID</span>
                      <strong>{user.id || "Not available"}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* COMPLAINT */}
          {activeTab === "complaints" && (
            <section>
              <div className="page-intro">
                <span className="page-eyebrow">USER SUPPORT</span>
                <h1>Complaints</h1>
                <p>Tell us about the issue you are facing.</p>
              </div>

              <div className="complaint-card">
                <div className="complaint-heading">
                  <div className="complaint-icon">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h2>Submit a Complaint</h2>
                    <p>Provide the details below so our team can understand your concern.</p>
                  </div>
                </div>

                <form onSubmit={submitComplaint}>
                  <label>Complaint Subject</label>
                  <input
                    type="text"
                    placeholder="Briefly describe your issue"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />

                  <label>Complaint Description</label>
                  <textarea
                    placeholder="Explain your issue in detail..."
                    rows="6"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />

                  {complaintMessage && (
                    <p style={{ color: "green", marginTop: "12px" }}>
                      {complaintMessage}
                    </p>
                  )}

                  {complaintError && (
                    <p style={{ color: "red", marginTop: "12px" }}>
                      {complaintError}
                    </p>
                  )}

                  <button
                    className="submit-complaint"
                    type="submit"
                    disabled={submitting}
                  >
                    <Send size={17} />
                    {submitting ? "Submitting..." : "Submit Complaint"}
                  </button>
                </form>
              </div>
            </section>
          )}

          {/* ABOUT */}
          {activeTab === "about" && (
            <section>
              <div className="page-intro">
                <span className="page-eyebrow">WHO WE ARE</span>
                <h1>About LeetSolveAI</h1>
                <p>Learn about our platform and the people behind it.</p>
              </div>

              <div className="about-card">
                <div className="about-logo">
                  <Code2 size={35} />
                </div>
                <h2>LeetSolve<span>AI</span></h2>
                <p>
                  LeetSolveAI is a coding practice platform designed
                  to help students improve their programming and
                  problem-solving skills.
                </p>
                <p>
                  Our goal is to make coding practice easier and
                  help learners prepare for technical interviews.
                </p>
              </div>

              <div className="team-section">
                <div className="section-heading">
                  <div>
                    <h2>Meet Our Team</h2>
                    <p>The developers behind LeetSolveAI.</p>
                  </div>
                </div>

                <div className="team-grid">
                  {[
                    { name: "Rahul", role: "Frontend Developer", initial: "R" },
                    { name: "Praveen", role: "Frontend Developer", initial: "P" },
                    { name: "Sachin", role: "Backend Developer", initial: "S" },
                    { name: "Prince", role: "Backend Developer", initial: "P" },
                  ].map((member) => (
                    <div className="team-card" key={member.name}>
                      <div className="team-avatar">{member.initial}</div>
                      <h3>{member.name}</h3>
                      <span className="team-role">{member.role}</span>
                      <div className="team-education">
                        <p>B.E. Computer Science Engineering</p>
                        <p>Chitkara University</p>
                        <span>Batch 2023</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

        </div>
      </main>
    </div>
  );
}

export default Dashboard;
