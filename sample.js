const express = require("express");
const mysql = require("mysql");
const path = require("path");
const app = express();
const port = 5500;

// MySQL Connection
const con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "12345",
  database: "admindb"
});

con.connect((error) => {
  if (error) throw error;
  console.log("Connected to MySQL");
});

// Serve static files (CSS, JS) from the same folder
app.use(express.static(__dirname));  // __dirname refers to the current directory

// Serve HTML file for the root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "dashboard2.html"));  // Serve sample.html
});

// API for patient Management
app.get("/patient_management", (req, res) => {
  con.query("SELECT * FROM patient_management", (error, result) => {
    if (error) throw error;
    res.json(result);
  });
});

// API for Billing
app.get("/billing", (req, res) => {
  con.query("SELECT * FROM billing", (error, result) => {
    if (error) throw error;
    res.json(result);
  });
});

// Repeat for other tables
app.get("/patient_appointments", (req, res) => {
  con.query("SELECT * FROM patient_appointments", (error, result) => {
    if (error) throw error;
    res.json(result);
  });
});

app.get("/report_generation", (req, res) => {
  con.query("SELECT * FROM report_generation", (error, result) => {
    if (error) throw error;
    res.json(result);
  });
});

app.get("/profile_settings", (req, res) => {
  con.query("SELECT * FROM profile_settings", (error, result) => {
    if (error) throw error;
    res.json(result);
  });
});

// Start Server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
