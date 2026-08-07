# Ledger — MERN Task Management Application

A full-stack task manager built with MongoDB, Express, React, and Node.js.
Users sign up, log in, and manage a personal, private list of tasks — creating,
editing, completing, deleting, filtering, and sorting them.

```
task-manager-app/
├── backend/     Express API + MongoDB (Mongoose) + JWT auth
└── frontend/    React (Vite) single-page app
```

## How this maps to the project's 6 phases

| Phase | Where it lives |
|---|---|
| 1. Project setup & backend config | `backend/server.js`, `backend/config/db.js`, `.env.example` |
| 2. User auth & authorization | `backend/models/User.js`, `backend/controllers/authController.js`, `backend/middleware/auth.js` (JWT), `frontend/src/context/AuthContext.jsx`, `frontend/src/pages/Login.jsx` / `Signup.jsx` |
| 3. Task creation & listing | `backend/controllers/taskController.js` (`createTask`, `getTasks`), `frontend/src/components/TaskForm.jsx`, `TaskCard.jsx` |
| 4. Task update & deletion | `updateTask` / `deleteTask` in the controller, status dropdown + delete button on each `TaskCard` |
| 5. Filtering & sorting | `getTasks` query params (`status`, `priority`, `search`, `sortBy`, `order`), `frontend/src/components/FilterBar.jsx` |
| 6. Deployment & finalization | See **Deployment** section below |

## Features

- Signup / login with hashed passwords (bcrypt) and JWT-based sessions
- Each user only ever sees their own tasks (enforced server-side, not just hidden in the UI)
- Create tasks with title, description, deadline, and priority
- Mark complete with one click, or move through pending → in‑progress → completed
- Edit status, delete tasks
- Filter by status/priority, search by title or description, sort by deadline/priority/title/date
- Overdue tasks are visually flagged
- Responsive layout (down to mobile)

## Prerequisites

- Node.js 18+
- A MongoDB database — either [MongoDB Atlas](https://www.mongodb.com/atlas) (free tier is enough) or a local `mongod` instance

## Local setup

### 1. Backend

```bash
cd backend
cp .env.example .env
# edit .env: set MONGO_URI to your connection string, and set a real JWT_SECRET
npm install
npm run dev        # starts on http://localhost:5000 (nodemon, auto-restarts)
```

Verify it's alive: `curl http://localhost:5000/api/health` → `{"status":"ok",...}`

### 2. Frontend

```bash
cd frontend
cp .env.example .env
# VITE_API_URL should point at your backend, e.g. http://localhost:5000/api
npm install
npm run dev         # starts on http://localhost:5173
```

Open http://localhost:5173, sign up, and start adding tasks.

## API reference

All `/api/tasks/*` routes require `Authorization: Bearer <token>`.

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/signup` | `{ name, email, password }` → creates a user, returns `{ token, user }` |
| POST | `/api/auth/login` | `{ email, password }` → returns `{ token, user }` |
| GET | `/api/auth/me` | Returns the logged-in user |
| GET | `/api/tasks` | List tasks. Query params: `status`, `priority`, `search`, `sortBy` (`deadline`\|`priority`\|`createdAt`\|`title`\|`status`), `order` (`asc`\|`desc`) |
| POST | `/api/tasks` | Create a task: `{ title, description?, deadline?, priority? }` |
| GET | `/api/tasks/:id` | Get a single task |
| PUT | `/api/tasks/:id` | Update any subset of `{ title, description, deadline, priority, status }` |
| DELETE | `/api/tasks/:id` | Delete a task |

## Deployment (Phase 6)

A common free-tier setup:

1. **Database** — create a free cluster on MongoDB Atlas, add a database user, and whitelist `0.0.0.0/0` (or your host's IP) under Network Access. Copy the connection string.
2. **Backend** — deploy the `backend/` folder to Render, Railway, or Fly.io:
   - Build command: `npm install`
   - Start command: `npm start`
   - Environment variables: `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `PORT` (most platforms set this for you), `CLIENT_ORIGIN` (your deployed frontend URL, e.g. `https://your-app.netlify.app`)
3. **Frontend** — deploy the `frontend/` folder to Netlify or Vercel:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Environment variable: `VITE_API_URL` → your deployed backend URL + `/api`
4. **Final checks** — after both are live: sign up a fresh account, create/edit/delete a task, refresh the page to confirm the session persists, and check the browser console/network tab for any CORS errors (fix by making sure `CLIENT_ORIGIN` on the backend exactly matches your frontend's URL).

## Notes on scope

This is a complete, working implementation of every phase in the brief. If you want to extend it further, natural next steps would be: task pagination, drag-and-drop reordering, email verification, password reset, and dark/light theme toggle.
