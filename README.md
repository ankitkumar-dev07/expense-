# 💎 Finora AI — Smart Personal Finance Management Platform

**Take control of your money. Make smarter financial decisions.**

Finora AI is a modern personal finance management platform designed to help users track expenses, manage budgets, monitor savings goals, and understand their financial habits through intelligent analytics and AI-powered assistance.

Built with the MERN stack, Finora AI combines a modern user interface, secure authentication, financial data visualization, and AI integration into one unified platform.

---

## ✨ Key Features

- **Personal Finance Dashboard** — Get an overview of your financial activity.
- **Transaction Management** — Track and organize income and expenses.
- **Budget Management** — Create budgets and monitor spending.
- **Savings Goals** — Set financial goals and track progress.
- **Financial Analytics** — Understand spending patterns through charts and visualizations.
- **AI Financial Assistant** — Get intelligent assistance with financial insights.
- **Recurring Transactions** — Organize recurring financial activities.
- **Authentication & Security** — Secure user authentication and protected routes.
- **Responsive UI** — Modern interface designed for different screen sizes.
- **Theme Support** — Enjoy a polished and consistent visual experience.

*Note: Individual features depend on their current implementation and configuration.*

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router
- Axios
- React Hook Form
- Zod
- Recharts
- Framer Motion
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Helmet
- Express Rate Limit
- Zod Validation

### AI Integration
- AI Provider Abstraction
- Ollama Support
- Configurable AI Model Integration

### Deployment & Tools
- Git & GitHub
- Render
- MongoDB Atlas
- VS Code
- Thunder Client

---

## 📁 Project Structure

```text
FINORA-AI/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── store/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd FINORA-AI
```

### 2. Install Dependencies

```bash
npm install
npm run install:all
```

### 3. Configure Backend Environment

Create a `.env` file inside the `backend` directory.

```env
NODE_ENV=development
PORT=5000

MONGODB_URI=your_mongodb_connection_string

CLIENT_URL=http://localhost:5173

JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret

AI_PROVIDER=ollama
AI_BASE_URL=http://127.0.0.1:11434/v1
AI_API_KEY=
AI_MODEL=llama3.2
```

### 4. Configure Frontend Environment

Create a `.env` file inside the `frontend` directory.

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start Development Servers

Run the backend and frontend using the project's configured development scripts.

Never upload `.env` files, database credentials, or JWT secrets to GitHub.

---

## 🌐 Deployment

Finora AI is designed for deployment using:

- **Frontend:** Render Static Site
- **Backend:** Render Web Service
- **Database:** MongoDB Atlas

Configure the production environment variables before deployment. Set the frontend API URL to the deployed backend URL and configure the backend CORS origin to the deployed frontend URL.

---

## 🎨 Design Philosophy

Finora AI follows a premium finance dashboard design approach.

- Burgundy and Champagne-inspired color palette.
- Clean and modern layouts.
- Easy-to-understand financial visualizations.
- Smooth interactions and animations.
- Focus on usability and readability.

---

## 🔐 Security

Security considerations include:

- Password hashing.
- JWT-based authentication.
- Protected API routes.
- Request validation.
- Security headers.
- Rate limiting.
- Environment-based configuration.

---

## 🚀 Project Goals

The goal of Finora AI is to make personal financial management simpler, smarter, and more accessible by combining full-stack web development with AI-powered capabilities.

---

## 👨‍💻 Developer

**Ankit Kumar**

MERN Stack Developer | Full-Stack Developer | AI Enthusiast

- GitHub: https://github.com/ankitkumar-dev07
- LinkedIn: https://www.linkedin.com/in/ankitkumar-da/

---

## 📄 License

This project is available for educational and portfolio purposes. Add an appropriate open-source license before permitting reuse or redistribution.

---

<p align="center">
  **Finora AI — Your Money. Your Goals. Your Future.**
</p>
