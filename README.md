# HRMS Lite

**HRMS Lite** is a streamlined, full-stack Human Resource Management System designed for small to medium-sized teams. It simplifies employee record management and daily attendance tracking through a clean, modern interface.

![HRMS Light Dark Mode Support](https://img.shields.io/badge/Dark%20Mode-Supported-black)
![License](https://img.shields.io/badge/License-MIT-blue)

## 🌟 Project Overview

This application serves as a centralized platform for:
*   **Employee Management**: comprehensive CRUD operations for staff records.
*   **Attendance Tracking**: Daily "Present/Absent" marking with historical views.
*   **Visual Analytics**: Monthly attendance grids and dashboard statistics.
*   **Secure Access**: JWT-based authentication for administrative actions.

## 💻 Tech Stack

### Frontend
*   **Framework**: React (Vite)
*   **Styling**: Tailwind CSS, Vanilla CSS (for custom animations)
*   **Icons**: Lucide React
*   **HTTP Client**: Axios
*   **Routing**: React Router DOM

### Backend
*   **Framework**: Django REST Framework (DRF)
*   **Language**: Python 3.9+
*   **Authentication**: Simple JWT
*   **Database**:
    *   Development: SQLite
    *   Production: PostgreSQL (via `dj-database-url`)
*   **Deployment**: Ready for Render (Backend) & Vercel (Frontend)

## 🔐 Authentication Note & Demo Credentials

The assignment assumes a **single admin user with no authentication required**.

However, **basic JWT authentication** was added to simulate a realistic admin-only internal system.  
All core assignment functionality remains unchanged.

### Demo Admin Login
```bash
Username: admin
Password: admin@123
```
## 🚀 How to Run Locally

### Prerequisites
*   Node.js (v16+)
*   Python (v3.9+)
*   PostgreSQL (Optional, defaults to SQLite if `.env` is missing)

### 1. Backend Setup

1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Create and activate a virtual environment:
    ```bash
    python -m venv venv
    # Windows
    venv\Scripts\activate
    # macOS/Linux
    source venv/bin/activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Configure Environment (Optional for Local):
    *   Create a `.env` file in `backend/` if you want to use PostgreSQL or custom settings.
    *   *If no `.env` is found, it defaults to SQLite.*
5.  Run migrations and start server:
    ```bash
    python manage.py migrate
    python manage.py createsuperuser # Create admin account
    python manage.py runserver
    ```
    *Backend runs at `http://127.0.0.1:8000`*

### 2. Frontend Setup

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure API Endpoint:
    *   By default, it connects to `https://hrms-lite-production-16c4.up.railway.app/api/`.
    *   To change this (e.g., for testing a production backend locally), create a `.env` file in `frontend/`:
        ```env
        VITE_API_URL=https://your-production-backend.onrender.com/api/
        ```
4.  Start the development server:
    ```bash
    npm run dev
    ```
    *Frontend runs at `http://localhost:5174`*

## 🔗 API Endpoints

All endpoints are prefixed with `/api/`. **Authentication verified via Bearer Token.**

### Authentication
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/token/` | Obtain Access & Refresh Tokens |
| `POST` | `/token/refresh/` | Refresh Access Token |

### Employees
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/employees/` | List all employees |
| `POST` | `/employees/` | Add a new employee |
| `GET` | `/employees/{id}/` | Get details of specific employee |
| `PUT` | `/employees/{id}/` | Update employee details |
| `DELETE` | `/employees/{id}/` | Delete an employee |

### Attendance
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/attendance/` | List attendance records (filterable by date/employee) |
| `POST` | `/attendance/` | Mark attendance (Present/Absent) |
| `PUT` | `/attendance/{id}/` | Update an existing attendance record |

## ⚠️ Assumptions & Limitations

*   **Single Admin**: The system is designed for a single administrator/HR manager. It does not currently support multi-role access (e.g., Employee Login).
*   **Attendance Logic**: Attendance is strictly "Present" or "Absent". Time-tracking (clock-in/out) is not included in this Lite version.
*   **Browser Storage**: JWT tokens are stored in `localStorage` for simplicity.

## 🌍 Deployment Information

This project is configured for cloud deployment:

*   **Backend**: Includes `Procfile` and `build.sh` for **Render**.
    *   *Requires `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST` env vars.*
*   **Frontend**: Includes `vercel.json` for **Vercel**.
    *   *Requires `VITE_API_URL` env var pointing to the backend.*

---

*Developed by MOHD FAIZ KHAN*
