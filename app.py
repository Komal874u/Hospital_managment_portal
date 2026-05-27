from flask import Flask, jsonify, send_from_directory
import mysql.connector   
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# MySQL database connection
def get_db_connection():
    return mysql.connector.connect(
        host='localhost',
        user='root',          # Your MySQL username
        password='12345',     # Your MySQL password
        database='receptiondb'  # Your database name
    )

# Route to serve the dashboard HTML page
@app.route('/')
def index():
    return send_from_directory(os.getcwd(), 'komal.html')

# Route to fetch doctors data
@app.route('/doctors')
def doctors():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT * FROM doctors')
    doctors_data = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(doctors_data)

# Route to fetch patient appointments data
@app.route('/patient_appointments')
def patient_appointments():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT * FROM patient_appointments')
    appointments_data = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(appointments_data)

# Route to fetch emergency cases data
@app.route('/emergency_cases')
def emergency_cases():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute('SELECT * FROM emergency_cases')
    emergency_data = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(emergency_data)

if __name__ == '__main__':
    app.run(debug=True, port=5500)  # Change port if needed
