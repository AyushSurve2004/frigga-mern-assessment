# MERN Task Manager

A full-stack task manager built using MongoDB, Express.js, React.js, and Node.js. It allows users to create, view, complete, undo completion, and delete tasks.

## Features

- View existing tasks
- Add a new task
- Mark tasks as complete or incomplete
- Delete tasks
- Display API and validation errors in the frontend
- Store tasks in MongoDB
- Preserve tasks after refreshing the application

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS
- Fetch API

### Backend
- Node.js
- Express.js
- Mongoose
- MongoDB
- dotenv
- CORS
- Nodemon

## Application Architecture

The application follows a simple client-server architecture:

1. React frontend provides the task management interface.
2. Express.js backend exposes REST API endpoints.
3. Mongoose handles communication between the backend and MongoDB.
4. MongoDB stores task records.

The frontend communicates with the backend using HTTP requests.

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
│   ├── .env.example
│   ├── server.js
│   └── package.json
├── screenshots/
│   └── task-manager.png
├── .gitignore
└── README.md
```

The actual database credentials are stored in `server/.env`. This file is excluded from Git using `.gitignore` and is not included in the public repository.

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB installation
- Git

### 1. Clone the Repository

```powershell
git clone https://github.com/AyushSurve2004/frigga-mern-assessment.git
cd frigga-mern-assessment
```

### 2. Backend Setup

```powershell
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

Configure the environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own valid connection string.

### 3. Frontend Setup

Open another terminal from the project root:

```powershell
cd client
npm install
```

## Running the Application

### Start the Backend

From the `server` directory:

```powershell
npm run dev
```

The backend runs on:

`http://localhost:5000`

### Start the Frontend

From the `client` directory, in another terminal:

```powershell
npm run dev
```

The Vite development server usually runs on:

`http://localhost:5173`

Open the frontend URL in your browser to use the application.

The frontend sends API requests to:

`http://localhost:5000/api/tasks`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Add a new task |
| PATCH | `/api/tasks/:id` | Update task completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

## Testing and Validation

The following checks were performed during development:

- Verified MongoDB connectivity and backend startup.
- Tested retrieving tasks using the GET endpoint.
- Verified successful task creation.
- Verified successful task completion updates.
- Verified successful task deletion.
- Tested empty and invalid task titles.
- Tested invalid completion values and confirmed the API returned `400 Bad Request`.
- Tested invalid task IDs.
- Manually tested adding, viewing, completing, undoing, deleting, and refreshing tasks in the browser.
- Ran JavaScript syntax checks and a frontend production build.

Example validation response for an invalid completion value:

```json
{
  "message": "Completed must be a boolean"
}
```

The frontend lint check reported one React set-state-in-effect warning.

No automated test suite was run; the major workflows and API operations were tested manually.

## Screenshots

![Task Manager Application](screenshots/task-manager.png)

## AI Development Experience

I used the Code0 VS Code extension during development to understand the existing project, improve API validation, handle frontend errors, and review the implementation.

I also independently checked the modified code, tested API responses, verified MongoDB connectivity, and tested the application workflows in the browser.

## CodeZero Development Activities

### 1. Initial Project Review

- **CodeZero assistance:** Reviewed the existing React frontend, Express backend, API routes, MongoDB integration, and project configuration.
- **Independent verification:** Inspected the project structure and checked the identified issues against the actual source files.
- **Outcome:** Identified areas requiring improvements before finalizing the application.

### 2. Backend Input Validation

- **CodeZero assistance:** Improved task title validation and added boolean validation for the task completion field in `server/routes/taskRoutes.js`.
- **Independent verification:** Tested empty titles, invalid title types, and invalid completion values using API requests.
- **Outcome:** Invalid inputs return appropriate `400 Bad Request` responses, while valid requests work correctly.

### 3. Frontend Error Handling

- **CodeZero assistance:** Improved API error handling in `client/src/App.jsx` and added user-visible error messages.
- **Independent verification:** Tested task creation, completion updates, deletion, and frontend behavior in the browser.
- **Outcome:** API errors can be displayed to users instead of being silently ignored.

### 4. MongoDB Startup Improvement

- **CodeZero assistance:** Improved `server/server.js` so the backend starts listening after a successful MongoDB connection.
- **Independent verification:** Checked the backend startup logs and confirmed successful database connectivity.
- **Outcome:** The backend waits for a successful database connection before starting the server.

### 5. Final Project Verification

- **CodeZero assistance:** Reviewed the final project and checked backend syntax, frontend build, API behavior, and validation handling.
- **Independent verification:** Manually tested the major application workflows and checked MongoDB connectivity.
- **Outcome:** Confirmed the application was functioning and documented the known lint warning and absence of an automated test suite.

## Known Limitations

- The application does not include user authentication or individual user accounts.
- The frontend currently uses a local backend API URL.
- An automated test suite has not been implemented.
- The application is intended as a small practical MERN project.

## Author

**Ayush Surve**

GitHub: [AyushSurve2004](https://github.com/AyushSurve2004)