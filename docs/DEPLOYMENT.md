# Deployment
1. Provision MongoDB Atlas with TLS and network allow-list.
2. Deploy backend on a Node 20+ host; set all backend environment variables. Set `NODE_ENV=production`, strong JWT secrets, and exact HTTPS `CLIENT_URL`.
3. Deploy `frontend` as a static Vite site; set `VITE_API_URL=https://api.yourdomain.tld/api`.
4. Configure HTTPS at both hosts, secure cookies, CORS allow-list, persistent/private upload storage, backups, monitoring and rate limits.
5. Configure a real LLM-compatible API or Ollama server. Add OCR and SMTP/email provider integrations before enabling receipt extraction and password-reset/verification emails.
Never use HTTP outside localhost development.
