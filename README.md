# Registration & Login App

Full-stack app with **React** frontend and **Node.js** backend, using **Aiven MySQL** for storage.

## Features

- **Signup**: Username, email, phone no, password, confirm password with validation
- **Login**: User (username), email, password → on success redirects to [Netflix Clone](https://netflix-clone-coral-six.vercel.app/)
- **Dashboard**: "Hello!! Welcome, verify your email"
- Passwords stored **encrypted** (bcrypt); **JWT** in cookie `authToken` on login

## Validations (Signup)

1. Password: min 8 length, at least one uppercase, one symbol
2. Password and confirm password must match
3. All fields mandatory

## Quick Start

### Backend

```bash
cd backend
npm install
npm start
```

Server runs at `http://localhost:5000`.  
Uses `.env` for DB and JWT secret (see `backend/.env`).

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173`.  
Signup → Login → on success redirects to Netflix clone.

### Database

Backend connects to **Aiven MySQL** and creates table `users` on first run.  
Configure in `backend/.env`: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`.

## API

| Method | Endpoint                 | Description        |
|--------|--------------------------|--------------------|
| POST   | `/registration/signup`   | Register new user  |
| POST   | `/registration/login`   | Login, sets cookie |

Signup body: `{ username, email, phone_no, password }`  
Login body: `{ username, email, password }`

## Project Structure

```
netflix clone/
├── backend/          # Node + Express + MySQL
│   ├── server.js     # Routes & logic
│   ├── db.js        # MySQL pool & table init
│   └── .env         # DB & JWT config
└── frontend/        # React + Vite
    └── src/
        ├── pages/   # Signup, Login, Dashboard
        ├── api.js   # API helpers
        └── validation.js
```
