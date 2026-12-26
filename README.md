# Finora AI

Premium personal-finance SaaS starter built with React, Vite, Tailwind, Redux Toolkit, Express, MongoDB and optional LLM/Ollama integrations.

## Requirements
- Node.js 20+ and npm
- MongoDB Atlas connection string (or local MongoDB for development)

## Setup
1. Copy `backend/.env.example` to `backend/.env` and configure `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, and `CLIENT_URL`.
2. From the root: `npm install`, `npm run install:all`.
3. Start both apps: `npm run dev`. Frontend: http://localhost:5173, API: http://localhost:5000.
4. Production frontend: `npm run build`. Deploy frontend and backend separately over HTTPS.

## Included functionality
- Registration/login/logout with bcrypt, short-lived access JWT and rotating refresh-token cookie.
- User-owned transaction CRUD, filters, pagination, CSV export, dashboard aggregates.
- Budgets, savings goals and contributions, recurring transaction definitions.
- Analytics endpoints, reports, settings, notification feed.
- AI assistant using authenticated read-only financial context; provider abstraction supports OpenAI-compatible endpoint or Ollama.
- Receipt upload endpoint with strict file validation and extraction integration seam (OCR provider credentials required).
- Responsive dashboard, charts, dark/light theme, five palettes, landing page.

## Security and production notes
Set strong random secrets, HTTPS origins, secure cookies, MongoDB Atlas TLS, email provider settings, and AI/OCR credentials before production. Password reset and verification token workflows are modeled as secure service seams; actual email delivery requires SMTP/provider credentials. PDF export uses browser print; CSV export is implemented.

See `docs/API.md`, `docs/DATABASE.md`, and `docs/DEPLOYMENT.md`.
