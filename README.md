# 🏡 IntelliEstate

IntelliEstate is an AI-powered real estate decision support platform built with a React + Tailwind frontend and a FastAPI backend. The app delivers role-based dashboards, property management, market analytics, and predictive intelligence for smarter real estate decisions.

## ✨ What It Does

- 🔐 Role-based access for buyers, agents, developers, and admins
- 🏘️ Property management with listing creation, editing, viewing, and deletion
- 📍 Location management and advanced search filters
- 📈 Market analytics with dashboard statistics, price trends, and demand trends
- 🤖 ML-powered predictions for property price, demand likelihood, ROI, and recommendations
- 🗄️ MySQL-compatible persistence with SQLAlchemy and automatic table creation
- ⚡ Fast development stack using React, Vite, FastAPI, and Tailwind CSS

## 🧱 Tech Stack

- Backend: Python, FastAPI, SQLAlchemy, Pydantic, Uvicorn
- ML: scikit-learn, XGBoost, statsmodels, SHAP
- Frontend: React, Vite, Tailwind CSS, React Router, Recharts, Axios
- Database: MySQL / MariaDB compatible

## 📁 Repository Structure

- `backend/` — FastAPI backend, database models, API routes, services, and ML modules
- `frontend/` — React application, UI pages, shared components, and API integration
- `backend/requirements.txt` — Python dependencies
- `frontend/package.json` — frontend dependencies and scripts

## 🚀 Setup Guide

### 1. Backend

1. Open a terminal and navigate to the backend directory:

    ```powershell
    cd backend
    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    ```

2. Install backend dependencies:

    ```powershell
    pip install -r requirements.txt
    ```

3. Create a `.env` file in `backend/` with these values:

    ```text
    APP_NAME=IntelliEstate
    DEBUG=True
    DATABASE_URL=mysql+pymysql://root:password@localhost/intelliestate
    SECRET_KEY=your_secret_key
    ALGORITHM=HS256
    ACCESS_TOKEN_EXPIRE_MINUTES=1440
    FRONTEND_URL=http://localhost:5173
    ```

4. Ensure MySQL is running and the database exists.

5. Start the API server:

    ```powershell
    uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
    ```

### 2. Frontend

1. Navigate to the frontend folder:

    ```powershell
    cd ..\frontend
    npm install
    ```

2. Start the frontend app:

    ```powershell
    npm run dev
    ```

3. Open the app in your browser at `http://localhost:5173`.

## 🌐 Running the App

- Backend API: `http://localhost:8000`
- Swagger docs: `http://localhost:8000/docs`
- Redoc docs: `http://localhost:8000/redoc`
- Frontend app: `http://localhost:5173`

## 🧩 API Endpoints

### Authentication

- `POST /auth/register` — Register a new user
- `POST /auth/login` — Log in and receive an access token
- `GET /auth/me` — Retrieve the current authenticated user

### Properties

- `GET /properties` — List properties with filters
- `GET /properties/{property_id}` — Get property details
- `POST /properties` — Create a new property listing
- `PUT /properties/{property_id}` — Update a property
- `DELETE /properties/{property_id}` — Delete a property listing
- `GET /properties/locations/all` — Get all locations
- `POST /properties/locations/create` — Create a new location

### Predictions

- `POST /predict/price` — Predict estimated price
- `POST /predict/demand` — Predict demand score
- `POST /predict/roi` — Estimate return on investment
- `POST /predict/recommend` — Get recommended properties

### Analytics

- `GET /analytics/stats` — Dashboard analytics
- `GET /analytics/price-trends` — City price trends
- `GET /analytics/demand-trends` — Demand trend metrics

### Admin

- `GET /admin/users` — List registered users
- `DELETE /admin/users/{user_id}` — Remove a user
- `GET /admin/properties/all` — Count total property records

## 🔧 Environment Variables

The backend uses `.env` and `pydantic-settings`. Key values include:

- `DATABASE_URL`
- `SECRET_KEY`
- `ALGORITHM`
- `ACCESS_TOKEN_EXPIRE_MINUTES`
- `FRONTEND_URL`

## 💡 Notes

- The backend auto-creates tables from SQLAlchemy models at startup.
- CORS allows the frontend URL and common local dev ports.
- Frontend routes are protected by role-based authentication.

