# API Testing Guide

This guide explains how to test the HRMS API endpoints.

## Option 1: VS Code REST Client (Recommended)

I've created a file named `backend/api_tests.http` for you. This is the easiest way to test.

1.  Open `backend/api_tests.http` in VS Code.
2.  Install the **"REST Client"** extension if you haven't already.
3.  Click the `Send Request` link that appears above each URL.
4.  **Start with the "Login" request** to get your authentication token. The file is set up to automatically use this token for subsequent requests.

## Option 2: Using cURL (Terminal)

You can also use `curl` commands in your terminal. Replace `<token>` with the access token you get from the login step.

### 1. Login
```bash
curl -X POST http://localhost:8000/api/token/ \
     -H "Content-Type: application/json" \
     -d '{"username": "admin", "password": "password123"}'
```

### 2. List Employees
```bash
curl -X GET http://localhost:8000/api/employees/ \
     -H "Authorization: Bearer <token>"
```

### 3. Create Employee
```bash
curl -X POST http://localhost:8000/api/employees/ \
     -H "Authorization: Bearer <token>" \
     -H "Content-Type: application/json" \
     -d '{
           "employee_id": "EMP001",
           "name": "John Doe",
           "email": "john@example.com",
           "department": "Engineering",
           "position": "Software Engineer",
           "date_of_joining": "2024-01-01"
         }'
```

### 4. Get Employee Details
```bash
curl -X GET http://localhost:8000/api/employees/EMP001/ \
     -H "Authorization: Bearer <token>"
```

### 5. Mark Attendance
```bash
curl -X POST http://localhost:8000/api/attendance/ \
     -H "Authorization: Bearer <token>" \
     -H "Content-Type: application/json" \
     -d '{"employee": "EMP001", "status": "PRESENT"}'
```
