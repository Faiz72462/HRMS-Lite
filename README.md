# HRMS Lite

**HRMS Lite** is a streamlined Human Resource Management System built to simplify employee tracking and attendance for small to medium-sized teams. It allows administrators to effortlessly manage staff records and track daily attendance with a clean, modern interface.

## Key Features

-   **Employee Management**: Easily add, update, and remove employee records.
-   **Attendance Tracking**: Mark daily attendance with a simple "Present" or "Absent" status.
-   **Monthly Overview**: Visual attendance grid with a clear month/year view.
-   **Dashboard Statistics**: Real-time insights into daily attendance and total staff count.
-   **Responsive Design**: A professional, dark-mode friendly UI built with Tailwind CSS.

## Technology Stack

This project leverages a robust modern stack for performance and scalability:

-   **Frontend**: React (Vite), Tailwind CSS, Lucide Icons
-   **Backend**: Django REST Framework (Python)
-   **Database**: SQLite (Dev) / PostgreSQL (Prod)

## Getting Started

### Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Set up your virtual environment and install dependencies:
    ```bash
    python -m venv venv
    source venv/bin/activate  # or .\venv\Scripts\activate on Windows
    pip install -r requirements.txt
    ```
3.  Run migrations and start the server:
    ```bash
    python manage.py migrate
    python manage.py runserver
    ```

### Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies and start the dev server:
    ```bash
    npm install
    npm run dev
    ```

## API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/employees/` | Retrieve all employees |
| `POST` | `/api/employees/` | Create a new employee |
| `PUT` | `/api/employees/<id>/` | Update employee details |
| `DELETE` | `/api/employees/<id>/` | Remove an employee |
| `GET` | `/api/attendance/` | Fetch attendance records |
| `POST` | `/api/attendance/` | Mark attendance |

---

*Built with ❤️ for efficient team management.*
