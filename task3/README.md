# Auth Demo — Task 3

Full-stack signup/login with bcrypt + JWT, httpOnly cookies, and React protected routes.

## Quick start

```bash
# Server (port 3001)
cd server && npm install && npm run dev

# Client (port 5173)
cd client && npm install && npm run dev
```

## Security notes

- Tokens stored in **httpOnly cookies** — JS cannot read them (blocks XSS token theft)
- Never use `localStorage` for tokens
- `sameSite: lax` mitigates CSRF
- bcrypt cost factor 12
- Keep access tokens short-lived (15m here); add refresh tokens for production
