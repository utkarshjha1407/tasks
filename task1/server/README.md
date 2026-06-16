# Task CRUD API — Express + MongoDB

## Setup

```bash
cp .env.example .env
npm install
npm run dev
```

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/tasks | List (supports `?status=`, `?priority=`, `?page=`, `?limit=`) |
| GET | /api/tasks/:id | Get single task |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Replace task |
| PATCH | /api/tasks/:id | Partial update |
| DELETE | /api/tasks/:id | Delete task |

## Task Schema

| Field | Type | Values |
|-------|------|--------|
| title | String (required) | max 100 chars |
| description | String | max 500 chars |
| status | String | `todo`, `in-progress`, `done` |
| priority | String | `low`, `medium`, `high` |
