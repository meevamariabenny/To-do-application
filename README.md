# TaskFlow — Full-Stack To-Do Application

TaskFlow is a beginner-friendly full-stack To-Do application built with React, Express.js, and MongoDB. It lets you create, view, edit, complete/uncomplete, search, filter, sort, and delete tasks, with all task data persisted in MongoDB.

---

## Features

- **Task Management (CRUD):** Add tasks with a title, optional description, priority (`Low`, `Medium`, `High`), and optional due date; view full task details; edit existing tasks; toggle completion status; and delete tasks with a confirmation dialog.
- **Organization & Discovery:** Live task counts (Total, Pending, Completed), status filters (`All`, `Pending`, `Completed`), priority filtering, title search, and sorting (Newest First, Oldest First, Due Date, Priority).
- **Responsive & Accessible UI:** Clean layout for desktop, tablet, and mobile screens with loading states, empty states, form validation, and clear error/success notifications.
- **Persistent Storage:** All tasks are stored in MongoDB through Mongoose so data persists across server restarts.

---

## Technologies Used

- **Frontend:** React 18, Vite, JavaScript (JSX), CSS
- **Backend:** Node.js, Express.js (CommonJS `require` / `module.exports`)
- **Database:** MongoDB with Mongoose ODM
- **Other Tools:** `cors`, `dotenv`, `nodemon`

---

## Project Folder Structure

```text
project/
├── client/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── ConfirmDialog.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── SummaryCards.jsx
│   │   │   ├── TaskDetailModal.jsx
│   │   │   ├── TaskFilters.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   └── TaskList.jsx
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── utils/
│   │   │   └── dateUtils.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── .gitignore
├── ANTIGRAVITY.md
└── README.md
```

---

## Prerequisites

Before running the application on Windows, make sure you have:

1. **Node.js** (v18 or newer recommended) and **npm** installed:
   ```powershell
   node -v
   npm -v
   ```
2. **MongoDB** (choose one option):
   - **Option A — Local MongoDB:** Install MongoDB Community Server and ensure the MongoDB Windows service is running on port `27017`.
   - **Option B — MongoDB Atlas (Cloud):** Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas), create a database user, allow network access (your IP address), and copy the connection string.

---

## Backend Setup (`server` folder)

### 1. Install backend dependencies

Open PowerShell or Command Prompt and run these commands from the **project root**:

```powershell
cd server
npm install
```

### 2. Configure the backend `.env` file

From the `server` folder, copy `.env.example` to `.env` (if `.env` does not already exist):

```powershell
copy .env.example .env
```

Open `server\.env` and configure your values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
CLIENT_URL=http://localhost:5173
```

- **For Local MongoDB:** Keep `MONGO_URI=mongodb://127.0.0.1:27017/todo_app`.
- **For MongoDB Atlas:** Replace `MONGO_URI` with your Atlas URI, for example:
  ```env
  MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/todo_app?retryWrites=true&w=majority
  ```

> **Note:** Never commit `.env` files or real database credentials to Git. `.env` is already listed in `.gitignore`.

### 3. Start the backend server

Run inside the `server` folder:

- Development mode (auto-restarts on file changes with `nodemon`):
  ```powershell
  npm run dev
  ```
- Production mode:
  ```powershell
  npm start
  ```

When connected successfully, the terminal prints:
```text
MongoDB connected: ...
Server running on http://localhost:5000
```

---

## Frontend Setup (`client` folder)

Open a **second** PowerShell or Command Prompt window so the backend stays running.

### 1. Install frontend dependencies

From the **project root**, navigate to `client` and install packages:

```powershell
cd client
npm install
```

### 2. Configure the frontend `.env` file

From the `client` folder, copy `.env.example` to `.env` (if `.env` does not already exist):

```powershell
copy .env.example .env
```

Verify `client\.env` contains:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start the frontend development server

Run inside the `client` folder:

```powershell
npm run dev
```

Other available frontend scripts (run inside `client`):

- `npm run build` — Create a production build in `client/dist`
- `npm run preview` — Preview the production build locally

---

## Local URLs

- **Frontend (React + Vite):** `http://localhost:5173`
- **Backend API Base URL:** `http://localhost:5000/api`
- **Backend Health Check:** `http://localhost:5000/api/health`

---

## API Endpoints

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | Get all tasks (supports optional `status`, `priority`, `search`, and `sort` query params) |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update an existing task |
| `PATCH` | `/api/tasks/:id/complete` | Toggle or set a task's completion status |
| `DELETE` | `/api/tasks/:id` | Delete a task |

### Example JSON Response

Success response:

```json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": []
}
```

Error response:

```json
{
  "success": false,
  "message": "Task not found"
}
```

---

## Troubleshooting

### 1. MongoDB connection failed (`ECONNREFUSED 127.0.0.1:27017`)
- Make sure MongoDB is installed and running locally. In PowerShell (Run as Administrator if needed), check or start the service:
  ```powershell
  net start MongoDB
  ```
- If you are using **MongoDB Atlas**, confirm that:
  - Your `MONGO_URI` in `server\.env` has the correct username, password, and database name.
  - Special characters in your password are URL-encoded.
  - Your current IP address is whitelisted under **Network Access** in the Atlas dashboard.

### 2. Port already in use (`EADDRINUSE`)
- **Backend (`5000`):** Either stop the program using port `5000` or change `PORT=5001` in `server\.env` and update `VITE_API_URL=http://localhost:5001/api` in `client\.env`.
- **Frontend (`5173`):** If Vite switches to another port (such as `5174`), update `CLIENT_URL` in `server\.env` to match that URL and restart the backend so CORS allows requests.

### 3. Frontend shows "Unable to reach the server"
- Confirm the backend server is running in `server/` (`npm run dev` or `npm start`).
- Check that `client\.env` matches the backend port (`VITE_API_URL=http://localhost:5000/api`).
- Restart the Vite dev server after editing `client\.env`.
