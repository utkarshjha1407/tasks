# Project — Full Stack App

Combines all 4 tasks into one unified project.

| Task | What it covers |
|------|---------------|
| Task 1 | CRUD API (Tasks resource, Mongoose, validation, error handling) |
| Task 2 | React SPA (functional components, hooks, React Router, axios) |
| Task 3 | Auth (bcrypt passwords, JWT, httpOnly cookies, protected routes) |
| Task 4 | Docker (server + client + mongo containers, Nginx reverse proxy) |

## Quick Start (Docker)

```bash
cd project
cp server/.env.example server/.env   # set a strong JWT_SECRET
docker-compose up --build
```

App → http://localhost

## Local Dev

```bash
# Terminal 1 — backend
cd project/server
cp .env.example .env        # set MONGO_URI=mongodb://localhost:27017/project
npm install
npm run dev                 # http://localhost:5000

# Terminal 2 — frontend
cd project/client
npm install
npm run dev                 # http://localhost:5173
```

## Structure

```
project/
├── server/
│   ├── src/
│   │   ├── index.js              app entry, morgan, cors, cookie-parser
│   │   ├── config/db.js          mongoose connection
│   │   ├── middleware/
│   │   │   ├── auth.js           JWT guard (protect middleware)
│   │   │   └── errorHandler.js   centralised error handling
│   │   ├── models/
│   │   │   ├── User.js           bcrypt hashing, comparePassword
│   │   │   └── Task.js           title/desc/status/priority + owner ref
│   │   └── routes/
│   │       ├── auth.js           signup / login / logout / me
│   │       └── tasks.js          GET list, GET one, POST, PUT, PATCH, DELETE
│   ├── .env.example
│   └── Dockerfile
├── client/
│   ├── src/
│   │   ├── api/axios.js          axios instance + 401 interceptor
│   │   ├── context/AuthContext   login / signup / logout state
│   │   ├── components/
│   │   │   ├── Navbar            sticky nav with auth-aware links
│   │   │   └── ProtectedRoute    redirects unauthenticated users
│   │   └── pages/
│   │       ├── LoginPage
│   │       ├── SignupPage
│   │       ├── TasksPage         list, filter, delete
│   │       └── TaskFormPage      create / edit
│   ├── nginx.conf
│   └── Dockerfile
└── docker-compose.yml
```

## Security Notes

- Passwords hashed with bcrypt (cost 12)
- JWT in httpOnly + SameSite=strict cookie — not readable by JS
- `secure: true` auto-enabled in production (requires HTTPS)
- CORS locked to `CLIENT_ORIGIN` env var
- Never store tokens in localStorage
