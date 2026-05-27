import pymysql
from docx import Document
from flask import Flask, send_file, render_template
import os

app = Flask(__name__)

# Global variable to store the report path
report_path = 'patient_report.docx'

# Function to generate the report
def generate_report():
    try:
        # Step 1: Connect to MySQL Database
        connection = pymysql.connect(
            host='localhost',
            user='root',
            password='12345',
            database='healthcare_systemdb'
        )
        cursor = connection.cursor()

        # Step 2: Fetch Patient Report Data
        query = """
        SELECT 
            CONCAT(p.first_name, ' ', p.last_name) AS patient_name,
            p.date_of_birth AS date_of_birth,
            p.gender AS gender,
            p.contact_number AS contact_number,
            pr.report_date AS report_date,
            pr.report_details AS test_results,
            pr.diagnosis AS diagnosis_comments
        FROM 
            patients p
        JOIN 
            patient_reports pr ON p.patient_id = pr.patient_id
        ORDER BY 
            pr.report_date DESC;
        """
        cursor.execute(query)
        rows = cursor.fetchall()

        # Step 3: Create a Word Document
        doc = Document()
        doc.add_heading('Patient Report', 0)

        for row in rows:
            patient_name, date_of_birth, gender, contact_number, report_date, test_results, diagnosis_comments = row
            
            doc.add_heading('Patient Information', level=1)
            doc.add_paragraph(f'Name: {patient_name}')
            doc.add_paragraph(f'Date of Birth: {date_of_birth}')
            doc.add_paragraph(f'Gender: {gender}')
            doc.add_paragraph(f'Contact Number: {contact_number}')
            
            doc.add_heading('Report Details', level=1)
            doc.add_paragraph(f'Report Date: {report_date.strftime("%B %d, %Y")}')
            doc.add_paragraph(f'Test Results: {test_results}')
            doc.add_paragraph(f'Diagnosis/Comments: {diagnosis_comments}')
            
            doc.add_page_break()

        # Save the Word document
        doc.save(report_path)

        # Close the database connection
        cursor.close()
        connection.close()

    except Exception as e:
        print(f"Error: {e}")

@app.route('/')
def home():
    return render_template('dashboard3.html')  # Make sure you have an index.html file for your frontend

@app.route('/generate_report')
def generate_and_show_report():
    generate_report()
    return send_file(report_path, as_attachment=True)  # Send the file for download

if __name__ == '__main__':
    app.run(debug=True)
