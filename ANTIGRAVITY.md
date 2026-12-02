# ANTIGRAVITY.md --- Full-Stack To-Do Application

## Project objective

Build a complete, beginner-friendly full-stack To-Do application. The
application must allow a user to create, view, edit, complete, and
delete tasks. Persist all task data in MongoDB so tasks remain available
after the server restarts.

Generate the actual working project files, not just a plan or code
snippets. Make the application runnable locally and include clear setup
instructions in `README.md`.

## Mandatory technology requirements

-   **Frontend:** React.js with Vite
-   **Backend:** Node.js with Express.js
-   **Database:** MongoDB using Mongoose
-   **Language:** JavaScript only
-   **Node.js module system:** CommonJS only (`require()` and
    `module.exports`)
-   **Do not use TypeScript** (`.ts` or `.tsx` files are not allowed).
-   Use `.js` / `.jsx` files as appropriate.
-   Do not use ES module syntax (`import` / `export`) in the Node.js
    backend. CommonJS is mandatory there.
-   The React frontend may use the standard Vite React setup and JSX.
    Keep all frontend code in JavaScript/JSX.

## Application features

### 1. Task management

Each task must have:

-   `title` --- required short task name
-   `description` --- optional details
-   `completed` --- boolean, default `false`
-   `priority` --- `Low`, `Medium`, or `High`, default `Medium`
-   `dueDate` --- optional date
-   `createdAt` and `updatedAt` --- timestamps

The user must be able to:

1.  Add a task.
2.  View all tasks.
3.  Edit a task.
4.  Mark a task as completed or incomplete.
5.  Delete a task, with a confirmation step.
6.  View task details clearly.

### 2. Task organization

-   Show all tasks.
-   Filter by `All`, `Pending`, and `Completed`.
-   Filter by priority.
-   Search tasks by title.
-   Show useful task counts: total, pending, and completed.
-   Sort tasks sensibly, such as newest first or due date first.

### 3. User interface

Create a clean, modern, responsive interface that works on desktop,
tablet, and mobile.

Suggested layout:

-   Header with application name, a short subtitle, and an Add Task
    button.
-   Summary cards for total, pending, and completed tasks.
-   Search input and filter controls.
-   Task list displayed as attractive cards or rows.
-   Each task should visibly show its title, description (if present),
    priority, due date (if present), and completion status.
-   Provide an add/edit form in a modal or a clearly separated panel.
-   Include empty states, loading indicators, and readable error
    messages.
-   Use accessible labels, keyboard-friendly controls, and adequate
    color contrast.

Use a consistent design system with spacing, typography, and a
restrained color palette. Avoid unnecessary visual effects. The
interface should feel polished but remain simple to use.

## Backend requirements

Create a REST API using Express.

### API endpoints

  ---------------------------------------------------------------------------
  Method                  Endpoint                    Purpose
  ----------------------- --------------------------- -----------------------
  GET                     `/api/tasks`                Get all tasks

  GET                     `/api/tasks/:id`            Get one task

  POST                    `/api/tasks`                Create a task

  PUT                     `/api/tasks/:id`            Update a task

  PATCH                   `/api/tasks/:id/complete`   Toggle or update
                                                      completion status

  DELETE                  `/api/tasks/:id`            Delete a task
  ---------------------------------------------------------------------------

### Backend implementation

-   Use Express.js.
-   Use Mongoose to define the Task model and connect to MongoDB.
-   Use CommonJS exclusively in backend files.
-   Organize routes, controllers, models, and configuration into
    separate files.
-   Add JSON request parsing and CORS configuration for the frontend
    development origin.
-   Validate incoming data on the server.
-   Return appropriate HTTP status codes and consistent JSON responses.
-   Handle invalid MongoDB IDs and missing tasks gracefully.
-   Add centralized error-handling middleware.
-   Do not expose database credentials or secrets in source code.

Suggested response shape:

``` json
{
  "success": true,
  "message": "Tasks retrieved successfully",
  "data": []
}
```

For errors, return `success: false`, a useful `message`, and an
appropriate status code. Do not send stack traces or secrets to the
browser.

## MongoDB configuration

-   Use MongoDB with Mongoose.
-   Read the connection string from `MONGO_URI` in the backend `.env`
    file.
-   Include `.env.example` with placeholder values only.
-   Add `.env` to `.gitignore`.
-   Explain how to use either a local MongoDB installation or MongoDB
    Atlas.
-   Ensure the backend reports a clear connection error if MongoDB is
    unavailable.

## Frontend requirements

-   Use React functional components and hooks.
-   Use `fetch` or Axios consistently for API requests.
-   Keep API request logic in a separate service/helper file.
-   Keep components reasonably small and reusable.
-   Maintain UI state for tasks, loading, errors, search, filters, and
    the add/edit form.
-   Refresh the displayed data after successful create, update,
    completion, or delete operations.
-   Validate required form fields before submitting, while still
    validating on the server.
-   Display helpful success/error feedback.
-   Do not store the task list as the permanent source of truth in
    browser storage; MongoDB is the source of truth.

## Suggested project structure

Create a root project folder similar to:

``` text
todo-app/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskList.jsx
│   │   │   ├── TaskItem.jsx
│   │   │   ├── TaskFilters.jsx
│   │   │   └── SummaryCards.jsx
│   │   ├── services/
│   │   │   └── taskService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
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
└── README.md
```

You may adjust the structure if needed, but keep frontend and backend
clearly separated.

## Environment variables

Backend `server/.env`:

``` env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_app
CLIENT_URL=http://localhost:5173
```

Frontend `client/.env`:

``` env
VITE_API_URL=http://localhost:5000/api
```

Provide matching `.env.example` files with safe placeholder values.
Never commit real credentials.

## Scripts and local development

Configure useful npm scripts.

Backend `server/package.json` should include scripts such as:

-   `npm start` --- run the backend.
-   `npm run dev` --- run the backend with nodemon.

Frontend `client/package.json` should include:

-   `npm run dev` --- start the Vite development server.
-   `npm run build` --- create a production build.
-   `npm run preview` --- preview the production build.

Install only the dependencies that are needed. Use compatible stable
package versions.

## README requirements

Write a beginner-friendly `README.md` that explains:

1.  What the application does.
2.  Technologies used.
3.  Project folder structure.
4.  Prerequisites (Node.js, npm, and MongoDB or MongoDB Atlas).
5.  How to install backend dependencies.
6.  How to configure the backend `.env`.
7.  How to start the backend.
8.  How to install frontend dependencies.
9.  How to configure the frontend `.env`.
10. How to start the frontend.
11. The local URLs for the frontend and backend.
12. The API endpoints.
13. Common troubleshooting steps, especially MongoDB connection errors
    and port conflicts.

Give commands that work in a Windows terminal (PowerShell or Command
Prompt), and mention when commands should be run from the `client` or
`server` folder.

## Quality and verification checklist

Before considering the project complete:

-   [ ] All source files use JavaScript/JSX; no TypeScript files.
-   [ ] Backend uses CommonJS (`require` / `module.exports`), not ES
    modules.
-   [ ] MongoDB connection works through the environment variable.
-   [ ] The server starts without errors.
-   [ ] The React development server starts without errors.
-   [ ] The frontend can retrieve tasks from the backend.
-   [ ] Creating a task saves it in MongoDB.
-   [ ] Editing a task updates the MongoDB document.
-   [ ] Completing and uncompleting a task works.
-   [ ] Deleting a task removes it from MongoDB.
-   [ ] Search and filters work correctly.
-   [ ] Loading, empty, and error states are handled.
-   [ ] The layout works on mobile and desktop.
-   [ ] `.env` files are excluded from Git.
-   [ ] README setup instructions match the generated project.

Run the available build or verification commands and fix errors you
encounter. Do not claim that a feature works unless you have implemented
and checked it.

## Final instruction

First inspect the workspace. Then create the complete application in the
workspace using the requirements above. Do not stop after generating a
plan. Implement the frontend, backend, MongoDB model and connection,
API, styling, environment examples, and README. At the end, provide a
concise summary of the files created and exact commands the user should
run to start the application.
