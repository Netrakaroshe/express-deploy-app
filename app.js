const express = require("express");

const app = express();

// Use environment port or default to 3000
const PORT = process.env.PORT || 3000;

// Root route
app.get("/", (req, res) => {
  res.send("Application Deployed Successfully");
});

// Status route
app.get("/status", (req, res) => {
  res.json({
    status: "running",
    environment: "production"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});