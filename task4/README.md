# Docker Deployment — Task 4

The full containerized setup lives in the `project/` folder at the root.

## Structure

```
project/
├── server/Dockerfile       Node 20 Alpine, production deps only
├── client/Dockerfile       Multi-stage: Vite build → Nginx serve
├── client/nginx.conf       Serves React SPA + proxies /api to server
└── docker-compose.yml      mongo + server + client on shared network
```

## Run locally

```bash
cd project
cp server/.env.example server/.env   # set JWT_SECRET
docker-compose up --build
```

App → http://localhost

## Services

| Service | Image | Port |
|---------|-------|------|
| mongo | mongo:7 | internal only |
| server | project-server | internal :5000 |
| client | project-client (nginx) | 0.0.0.0:80 |
