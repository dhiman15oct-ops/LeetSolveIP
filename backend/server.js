
/* global require, process */

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./db");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const complaintRoutes = require("./routes/complaintRoutes");

const app = express();

// =====================================
// MIDDLEWARE
// =====================================

app.use(cors());
app.use(express.json());

// =====================================
// HOME ROUTE
// =====================================

app.get("/", (req, res) => {
  res.send("LeetSolveAI Backend is running!");
});

// =====================================
// API ROUTES
// =====================================

// User Authentication
app.use("/api/auth", authRoutes);

// Admin Authentication and Complaints
app.use("/api/admin", adminRoutes);

// User Complaint Submission
app.use("/api/complaints", complaintRoutes);

// =====================================
// DEBUG ROUTES
// =====================================

console.log("ADMIN ROUTES LOADED:",
  adminRoutes.stack
    .filter((route) => route.route)
    .map((route) => ({
      path: route.route.path,
      methods: Object.keys(route.route.methods),
    }))
);

console.log("COMPLAINT ROUTES LOADED:",
  complaintRoutes.stack
    .filter((route) => route.route)
    .map((route) => ({
      path: route.route.path,
      methods: Object.keys(route.route.methods),
    }))
);

// =====================================
// DATABASE TEST ROUTE
// =====================================

app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 AS result");

    return res.status(200).json({
      success: true,
      message: "MySQL connected successfully!",
      data: rows,
    });

  } catch (error) {
    console.error("Database error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// =====================================
// SERVER START
// =====================================

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log("LeetSolveAI Backend Started");
  console.log(`Server running on port ${PORT}`);
  console.log("Complaint API: POST /api/complaints");
  console.log("Admin API: GET /api/admin/complaints");
  console.log("--------------------------------");
});
