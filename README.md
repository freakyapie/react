# React Watchlist

A full-stack movie and book watchlist application built with React, TypeScript, FastAPI, and SQLite.

React Watchlist allows users to manage their personal movie collections, track their watching and reading progress, and search and filter their items. The application includes user authentication and a REST API backend.

## Features

- User registration, login, and logout
- JWT-based authentication
- Personal movie and book collections
- Add, edit, and delete movies
- Toggle watched status
- Add and delete books
- Toggle reading status
- Search and filter movies
- Debounced search
- Protected API endpoints
- Online/offline user status
- Interactive API documentation with Swagger UI

## Tech Stack

**Frontend**

- React
- TypeScript
- Vite
- React Router
- CSS

**Backend**

- Python
- FastAPI
- SQLite
- JWT Authentication
- SQLite database layer
- PyJWT
- Argon2 password hashing

## Project Structure

```text
react-watchlist/
├── frontend/
│   ├── src/
│   └── package.json
├── backend/
│   ├── app/
│   ├── examples/
│   ├── requirements.txt
│   └── app/schema.sql
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Python 3.9+
- Git

### 1. Clone the repository

```bash
git clone https://github.com/freakyapie/react.git
cd react-watchlist
```

### 2. Start the backend

Open a terminal:

```powershell
cd backend

python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt

Copy-Item .env.example .env
```

Generate a JWT secret:

```powershell
.\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(48))"
```

Add the generated value to `backend/.env`:

```env
JWT_SECRET=your-generated-secret
CORS_ORIGINS=http://localhost:3000
```

Start the API:

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.asgi:app --reload
```

Backend runs at `http://localhost:8000`.

Swagger documentation: `http://localhost:8000/docs`

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8000
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed by Vite.

## API

The backend exposes REST endpoints for authentication, users, movies, and books.

Private endpoints require a valid JWT:

```http
Authorization: Bearer <access_token>
```

See the interactive Swagger documentation at `/docs` for available endpoints and request schemas.

## Running Backend Tests

From the `backend` directory:

```powershell
.\.venv\Scripts\python.exe -m pytest -q
```

## Notes

- Each user has a private movie and book collection.
- New accounts start with empty collections.
- JWT access tokens expire after 30 minutes by default.
- SQLite is used as the local database; no separate database server is required.
- Environment files and secrets should never be committed to the repository.

## Future Improvements

- Automated end-to-end testing
- UI/UX improvements
- Deployment configuration

## License

This project is currently developed as a personal portfolio project.
