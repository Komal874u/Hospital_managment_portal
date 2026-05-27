// server.js
const express = require('express');
const mysql = require('mysql');
const path = require('path');

const app = express();
const port = 5500;

// Set up MySQL connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',         // Your MySQL username
    password: '12345',         // Your MySQL password
    database: 'receptiondb' // Your database name
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database: ' + err.stack);
        return;
    }
    console.log('Connected to the database');
});

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname)));

// Route to serve the HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard4.html'));
});

// Route to fetch doctors data
app.get('/doctors', (req, res) => {
    db.query('SELECT * FROM doctors', (err, result) => {
        if (err) {
            res.send('Error loading doctors data: ' + err);
            return;
        }
        res.json(result);
    });
});

// Route to fetch patient appointments data
app.get('/patient_appointments', (req, res) => {
    db.query('SELECT * FROM patient_appointments', (err, result) => {
        if (err) {
            res.send('Error loading patient appointments data: ' + err);
            return;
        }
        res.json(result);
    });
});

// Route to fetch emergency cases data
app.get('/emergency_cases', (req, res) => {
    db.query('SELECT * FROM emergency_cases', (err, result) => {
        if (err) {
            res.send('Error loading emergency cases data: ' + err);
            return;
        }
        res.json(result);
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
