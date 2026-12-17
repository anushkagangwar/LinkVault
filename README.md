
# 🔗 LinkVault – Personal Bookmark Manager

LinkVault is a modern personal bookmark manager that helps users save, organize, and manage their favorite websites and useful resources in one place.

## ✨ Features

- 🔖 Save bookmarks with title, URL, and description.
- 📂 Organize bookmarks into different categories.
- ⭐ Mark important bookmarks as favorites.
- 📊 View dashboard statistics.
- 🔍 Browse saved resources in one place.
- 🗄️ Store data persistently using Supabase PostgreSQL.
- ⚡ REST API integration between frontend and backend.
- 🎨 Premium dark-themed user interface.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- JavaScript
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- PostgreSQL
- Supabase
- Node.js PostgreSQL (`pg`) driver

## 🏗️ Architecture

```text
React Frontend
      |
      | HTTP Requests
      v
Express.js Backend
      |
      | SQL Queries
      v
Supabase PostgreSQL
```

## 📁 Project Structure

```text
LinkVault/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd LinkVault
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
DATABASE_URL=your_supabase_connection_string
```

Start the backend:

```bash
npm run dev
```

### 3. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/bookmarks` | Fetch all bookmarks |
| POST | `/api/bookmarks` | Create a bookmark |
| GET | `/api/categories` | Fetch all categories |
| GET | `/test-db` | Test database connection |

## 🗄️ Database Schema

**Categories**
- id
- name
- created_at

**Bookmarks**
- id
- title
- url
- description
- category_id
- is_favorite
- created_at
- updated_at

## 🎯 Project Goals

This project focuses on learning and implementing:

- React component-based development.
- Node.js and Express backend development.
- REST API development and integration.
- PostgreSQL database management.
- Supabase PostgreSQL connectivity.
- SQL queries and relational database concepts.
- Frontend and backend communication.

## 🔐 Security

- Database credentials are stored in environment variables.
- `.env` files are excluded from Git using `.gitignore`.
- Never expose database credentials publicly.

---

**Built with ❤️ using React, Express.js, and Supabase PostgreSQL.**
