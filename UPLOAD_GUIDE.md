# EduManage System - Dynamic Data Upload Guide

## Overview
The EduManage System now supports dynamic student data uploads. Teachers can upload student information via CSV or Excel files, and the system will automatically process and store the data in MongoDB.

## Features
- **CSV/Excel Upload**: Support for both `.csv` and `.xlsx` formats
- **Automatic Risk Calculation**: System automatically calculates risk scores based on CGPA and Attendance
- **Real-time Dashboard**: Dashboard updates with uploaded student statistics
- **Student Search**: Search students by name or PRN across uploaded data
- **Risk Analysis**: Predict individual student risk levels based on their academic data

## How to Use

### 1. Uploading Student Data

1. Go to **Teacher Portal** → **Upload Data**
2. Click the upload zone or drag and drop a CSV/Excel file
3. Wait for processing confirmation
4. Your students will appear in the dashboard and search pages

### 2. CSV File Format

Your CSV file must have the following columns (in any order):

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| PRN | String | Student Roll Number (Required, Unique) | PRN12345 |
| Name | String | Student Full Name (Required) | John Doe |
| CGPA | Number | Cumulative GPA (0-10) | 8.5 |
| Attendance | Number | Attendance Percentage (0-100) | 92 |
| Backlogs | Number | Number of backlog subjects | 0 |
| Semester | Number | Current semester (1-8) | 6 |
| Division | String | Class division (A, B, C, etc.) | A |

### 3. Sample CSV Format

```csv
PRN,Name,CGPA,Attendance,Backlogs,Semester,Division
PRN12345,John Doe,8.5,92,0,6,A
PRN12346,Jane Smith,6.8,70,2,6,B
PRN12347,Mike Johnson,7.5,85,1,6,A
```

A sample file is provided in the root directory: `SAMPLE_STUDENT_DATA.csv`

### 4. Risk Score Calculation

The system automatically calculates risk scores (0-100) based on:

**CGPA Contribution (0-50 points):**
- CGPA ≥ 8.0 → 10 points
- CGPA ≥ 7.0 → 20 points
- CGPA ≥ 6.0 → 35 points
- CGPA ≥ 5.0 → 50 points
- CGPA < 5.0 → 70 points

**Attendance Contribution (0-50 points):**
- Attendance ≥ 90% → 5 points
- Attendance ≥ 80% → 15 points
- Attendance ≥ 70% → 30 points
- Attendance ≥ 60% → 50 points
- Attendance < 60% → 70 points

**Risk Categories:**
- **Low Risk** (Score < 40): Good performance, minimal intervention needed
- **Medium Risk** (Score 40-70): Moderate concerns, regular monitoring recommended
- **High Risk** (Score > 70): Critical attention required, immediate intervention needed

## API Endpoints

All API endpoints are available at `http://localhost:5000/api/teacher/`

### Upload Data
```
POST /upload-students
Content-Type: multipart/form-data
Body: { file: <CSV or Excel file> }
Response: { success: true, message: "...", count: 10 }
```

### Get All Students
```
GET /students
Response: [ { _id, prn, name, cgpa, attendance, riskScore, ... } ]
```

### Search Students
```
GET /students/search?query=john
Response: [ { matching students } ]
```

### Get Statistics
```
GET /statistics
Response: { 
  totalStudents: 10,
  highRiskCount: 2,
  mediumRiskCount: 3,
  lowRiskCount: 5,
  avgCGPA: 7.25,
  avgAttendance: 82.5
}
```

### Get High Risk Students
```
GET /high-risk
Response: [ { high risk students sorted by risk score } ]
```

### Update Student
```
PATCH /students/:prn
Body: { cgpa: 8.5, attendance: 90 }
Response: { updated student data }
```

## Features Enabled by Dynamic Data

1. **Teacher Dashboard**: Shows real-time statistics of uploaded students
2. **Student Search**: Find and view detailed profiles of any student
3. **Risk Predictor**: Analyze individual student risk levels
4. **High Risk Alerts**: Automatic identification of at-risk students
5. **Data Tracking**: Upload history stored in browser localStorage

## Troubleshooting

### File Not Uploading
- Ensure file is in CSV or XLSX format
- Check file size is under 10MB
- Verify all required columns are present

### Students Not Appearing in Dashboard
- Check that MongoDB is running and connected
- Ensure server is running on port 5000
- Refresh the page after upload

### Incorrect Risk Scores
- Verify CGPA is between 0-10
- Verify Attendance is between 0-100
- Both values must be numbers, not text

## Backend Configuration

The upload feature uses:
- **Multer**: For handling file uploads
- **CSV Parser**: For parsing CSV files
- **MongoDB**: For persistent storage

Files are temporarily stored in `server/uploads/` directory and deleted after processing.

## Next Steps

1. Upload your first batch of student data using the sample CSV
2. Monitor student risk levels on the dashboard
3. Use the Student Search to review individual profiles
4. Analyze risk scores to identify at-risk students for intervention
