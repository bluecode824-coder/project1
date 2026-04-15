# 🧠 MindSpace AI — Productivity Dashboard

A full-stack MERN (MongoDB, Express, React, Node.js) AI-powered productivity dashboard with task management, Pomodoro focus timer, AI coaching, habit tracking, notes, and analytics.

## ✨ Features

- 🔐 **Authentication** — JWT-based register/login with user name display
- ✅ **Task Board** — Kanban-style task management with difficulty & AI sub-tasks
- ⏱️ **Focus Timer** — Pomodoro timer linked to specific tasks
- 🧠 **AI Coach** — Google Gemini-powered productivity coaching
- 📝 **Notes** — Quick note-taking
- 🌱 **Habit Tracker** — Daily habit streaks
- 📈 **Analytics** — Visual productivity insights
- 💬 **Personalized Greeting** — Dashboard greets you by name

## 🛠️ Tech Stack

| Layer    | Technology                        |
|----------|------------------------------------|
| Frontend | React (Vite), Vanilla CSS          |
| Backend  | Node.js, Express.js                |
| Database | MongoDB (Mongoose)                 |
| Auth     | JWT, bcryptjs                      |
| AI       | Google Gemini API                  |

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- Google Gemini API key

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
cd "MERN STACK"
```

### 2. Backend Setup
```bash
# Install root/backend dependencies
npm install

# Create a .env file in the root
cp .env.example .env
# Fill in your MONGO_URI, JWT_SECRET, and GEMINI_API_KEY
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

### 4. Run the project

**Backend** (from root):
```bash
npm run dev
```

**Frontend** (from `/frontend`):
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`  
Backend runs on `http://localhost:5001`

## 📁 Project Structure

```
MERN STACK/
├── backend/
│   ├── models/        # Mongoose schemas (User, Task)
│   ├── routes/        # Express routes (auth, tasks, ai)
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/  # React components
│       ├── App.jsx
│       └── index.css
└── package.json
```

## 🔒 Environment Variables

Create a `.env` file in the root with:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_google_gemini_api_key
```

## 📄 License

MIT
