const express = require("express");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables first
dotenv.config();

const connectDB = require("./config/database");
const { port } = require("./config/config");

const app = express();

// Parse incoming JSON requests
app.use(express.json());

// Serve uploaded images as static files
// Access via: GET /uploads/<filename>
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Root route — health check
app.get("/", (req, res) => {
  res.json({ message: "API is running", endpoints: "/api/auth" });
});

// Mount auth routes
const authRoutes = require("./routes/userroutes");
app.use("/api/auth", authRoutes);

// Global error handler (catches errors passed via next(err))
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ message: err.message || "Internal server error" });
});

// Connect to DB then start server
connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
});
