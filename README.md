# MERN Task Manager

A full-stack task manager built with MongoDB, Express, React, and Node.js. It allows users to create, view, complete, and delete tasks.

## Features

- View existing tasks
- Add a new task
- Mark a task as complete or incomplete
- Delete a task
- Display API and validation errors in the frontend
- Store tasks in MongoDB

## Technologies Used

### Frontend
- React
- Vite
- JavaScript
- HTML
- CSS
- Fetch API

### Backend
- Node.js
- Express
- Mongoose
- MongoDB
- dotenv
- CORS
- Nodemon

## Project Structure

```text
frigga-mern-assessment/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
└── .gitignore
```

Create `server/.env.example` before submission. This file does not exist yet.

Do not commit `server/.env` because it contains private credentials.

## Installation and Setup

Install Node.js and configure a MongoDB database before running the project.

### Backend Setup

```powershell
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### Frontend Setup

Open another terminal:

```powershell
cd client
npm install
```

### MongoDB Configuration

Set `MONGO_URI` in `server/.env` to a valid MongoDB connection string.

Local MongoDB example:

```env
MONGO_URI=mongodb://127.0.0.1:27017/task-manager
```

For MongoDB Atlas, use your database connection string.

The backend supports an optional `PORT` environment variable. It defaults to `5000`.

## Running the Application

### Start Backend

From the project directory:

```powershell
cd server
npm start
```

For automatic restarts during development:

```powershell
npm run dev
```

Backend URL:

`http://localhost:5000`

### Start Frontend

Open another terminal:

```powershell
cd client
npm run dev
```

Vite usually runs the frontend at:

`http://localhost:5173`

The frontend sends requests to:

`http://localhost:5000/api/tasks`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Add a task |
| PATCH | `/api/tasks/:id` | Update task completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

## Verified API and Validation Checks

The following checks were performed against the running backend:

- `GET /` returned `200 OK`.
- `GET /api/tasks` returned `200 OK` with JSON task data.
- MongoDB connected successfully and the backend started on port `5000`.
- Successful task creation was verified.
- Successful task completion updates were verified.
- Successful task deletion was verified.
- A PATCH request with a non-boolean `completed` value returned `400 Bad Request`:

```json
{
  "message": "Completed must be a boolean"
}
```

- DELETE requests using an invalid task ID returned `400 Bad Request`.
- Frontend lint ran and reported one React set-state-in-effect warning.
- JavaScript syntax and API response checks were performed.

No automated test suite was run.

## Screenshots

## Screenshots

![Task Manager Application](screenshots/task-manager.png)

## AI Development Experience

CodeZero was used to inspect and improve the MERN project. The following files were modified:

- `client/src/App.jsx`: Improved frontend API error handling and user-visible error messages.
- `server/routes/taskRoutes.js`: Added backend input validation for task titles and completion values.
- `server/server.js`: Improved MongoDB startup handling.

## CodeZero Tasks

1. **Initial project review:** Inspected the frontend, backend, MongoDB integration, API routes, validation, and project configuration.
2. **Backend input validation:** Updated task-route validation for task titles and completion values.
3. **Frontend error handling:** Updated the React frontend to display API error messages.
4. **MongoDB startup improvement:** Updated startup handling so the server starts after a successful MongoDB connection.
5. **Final project verification:** Verified MongoDB connectivity, selected API responses, frontend lint, and JavaScript syntax.