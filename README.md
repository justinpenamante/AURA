# AURA — Frontend and Backend

This folder combines the existing AURA React frontend with the Express/Prisma backend.

## Project structure

- `frontend/` — React, TypeScript, Vite and Tailwind application.
- `backend/` — Express API, Prisma schema, MySQL migration and authentication routes.

## Requirements

- Node.js 20.19+ or 22.12+
- MySQL 8
- npm

## 1. Configure the backend

Open a terminal in `backend/`:

```powershell
copy .env.example .env
npm install
```

Edit `backend/.env` locally. Set:
- `DATABASE_URL` to your own MySQL connection string.
- `PORT=5001`
- `FRONTEND_URL=http://localhost:5173`
- `JWT_SECRET` to a private random secret of at least 32 characters.

Do not upload or commit `.env`.

Generate the Prisma client:

```powershell
npx prisma generate
```

The included migration is the initial schema migration. If setting up a new empty database, run:

```powershell
npx prisma migrate dev
```

Start the backend:

```powershell
npm run dev
```

The API should respond at `http://localhost:5001/`.

## 2. Configure the frontend

Open another terminal in `frontend/`:

```powershell
copy .env.example .env
npm install
npm run dev
```

The frontend defaults to the backend at `http://localhost:5001`. Change `VITE_API_URL` in `frontend/.env` only if the API runs elsewhere.

## Authentication currently integrated

- Teacher registration (`POST /api/auth/register`)
- Teacher login (`POST /api/auth/login`)
- Current-session validation (`GET /api/auth/me`)
- Passwords are stored as salted scrypt hashes, not plain text.
- API access uses signed bearer tokens.
- The existing teacher workspace routes require an authenticated teacher.
- Logout clears the browser's stored session token.

Student self-registration is intentionally not enabled. The requirements specify student enrollment through the class workflow.

## Current integration boundary

The authentication flow is connected to MySQL through Prisma. The existing dashboard, attendance, gradebook, materials, assessments, analytics, and most class-page content still use the frontend's existing sample/local state. They have not been represented as fully database-backed features in this integration pass.

The existing database schema currently has separate `Class` and `Section` models, while the frontend class cards combine class and section information. That mapping should be agreed with the team before connecting class management and changing the schema.

## Notes

- Existing frontend visual styling and page components have been retained. The new sign-in/register screen is an additional route; it does not replace or redesign the teacher workspace.
- Do not share `.env` files, database passwords, or JWT secrets.
- For production, use HTTPS, secure deployment secrets, and a more hardened token/session strategy.
