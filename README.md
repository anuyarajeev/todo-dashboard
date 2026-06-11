# TodoFlow — MERN Task Manager

A full-stack MERN application for managing tasks with JWT authentication.

## Tech Stack
- **Frontend:** React (Vite), React Router v6, Axios, Recharts
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Auth:** JWT + bcryptjs

## Setup & Run

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongod`)

### 1. Install dependencies

```bash
# Server
cd server && npm install

# Client
cd ../client && npm install
```

### 2. Configure environment

Edit `.env` in the project root:
```
MONGO_URI=mongodb://localhost:27017/todo-dashboard
JWT_SECRET=supersecretjwtkey123
PORT=5000
```

### 3. Start the backend

```bash
cd server && npm run dev
```

### 4. Start the frontend (new terminal)

```bash
cd client && npm run dev
```

App runs at **http://localhost:5173**  
API runs at **http://localhost:5000**

## API Routes

| Method | Route              | Auth | Description       |
|--------|--------------------|------|-------------------|
| POST   | /api/auth/register | No   | Register user     |
| POST   | /api/auth/login    | No   | Login, get JWT    |
| GET    | /api/tasks         | Yes  | Get all tasks     |
| POST   | /api/tasks         | Yes  | Create task       |
| PUT    | /api/tasks/:id     | Yes  | Update task       |
| DELETE | /api/tasks/:id     | Yes  | Delete task       |
