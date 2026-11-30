# Architecture

```text
Browser
  |
  v
client (Vite :5173)
  |
  | future API requests
  v
server (Node.js :5000)
  |
  v
future data layer
```

- `client/`: frontend UI, semantic HTML, styles and frontend tests.
- `server/`: HTTP API and backend tests.
- `docs/`: audit findings, decisions and evidence.
- `tests/`: future integration and end-to-end tests.

Keep frontend and backend independently testable under one npm workspace. Store secrets in environment variables and never commit `.env`. Prefer native semantic elements before ARIA. Add a database only when persistent data is required.
