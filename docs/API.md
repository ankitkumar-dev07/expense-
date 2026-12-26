# API overview
Base URL: `/api`; JSON unless noted. Auth uses HttpOnly cookies.
- `POST /auth/register`, `/auth/login`, `/auth/logout`, `/auth/refresh`; `GET /auth/me`
- `GET /dashboard`
- `GET/POST /transactions`; `PATCH/DELETE /transactions/:id`; `GET /transactions/export.csv`
- `GET/POST /budgets`; `DELETE /budgets/:id`
- `GET/POST /goals`; `POST /goals/:id/contributions`
- `GET/POST /recurring`; `PATCH /recurring/:id/toggle`
- `GET/PATCH /settings`; `GET /notifications`; `POST /ai/chat`; `POST /receipts/scan`
All finance endpoints require authentication and scope records to the authenticated user. Validation failures return HTTP 400. AI returns 503 if provider configuration is missing.
