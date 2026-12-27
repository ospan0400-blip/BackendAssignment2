# Task Manager

Task Manager is a lightweight web application for creating, searching, editing, completing, and deleting tasks through a clean REST API backed by Express 5.

## Team Members
- **Omar Zhakiya** — Team Leader
- **Aldiyar Alimkhanov**

---

## Installation & Running

### Prerequisites
- **Node.js** `v18.11+` or `v20+` (required for the built-in `--watch` flag)

### Steps
1. Clone the repository and open the project root:
   ```bash
   git clone https://github.com/ospan0400-blip/BackendAssignment2.git
   cd task-manager
   ```
2. Install exact dependencies:
   ```bash
   npm ci
   ```
3. Start the server in development mode (auto-restarts on file changes):
   ```bash
   npm run dev
   ```
   Or start without watching:
   ```bash
   npm start
   ```
4. Open the application in your browser:
   - Default port: **`3000`** (`http://localhost:3000`)
   - You can override the port using the `PORT` environment variable (e.g., `PORT=4000 npm start`).

---

## API Endpoints

Base URL: `http://localhost:3000/api/tasks`

| Method | Path | Request Body | Success Code | Error Codes |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | None *(optional query: `?search=<text>`)* | `200 OK` | `500` |
| `GET` | `/api/tasks/:id` | None | `200 OK` | `400`, `404`, `500` |
| `POST` | `/api/tasks` | `{ "title": "string" }` | `201 Created` | `400`, `500` |
| `PATCH` | `/api/tasks/:id` | `{ "title": "string" }` and/or `{ "completed": boolean }` | `200 OK` | `400`, `404`, `500` |
| `DELETE` | `/api/tasks/:id` | None | `204 No Content` | `400`, `404`, `500` |

> **Note:** Unknown routes return `404 Not Found` with a JSON error message (`{ "message": "Route not found: ..." }`). Malformed JSON payloads return `400 Bad Request`.

---

## Folder Structure

```text
task-manager/
├── client/                # Frontend UI (HTML, Bootstrap 5 CSS, and vanilla JS using fetch)
├── src/                   # Express 5 backend source code (ES Modules)
│   ├── middleware/        # Custom request logger and /:id validation middleware
│   ├── routes/            # Express Router mapping URLs and HTTP methods to controllers
│   ├── controllers/       # Request handling, input validation, and HTTP response logic
│   ├── models/            # In-memory tasks array and data access functions
│   ├── app.js             # Express app configuration (middleware, static files, routes, error handlers)
│   └── server.js          # Server entry point that binds the port and starts listening
├── package.json           # Project metadata, ES Module config, dependencies, and npm scripts
├── package-lock.json      # Locked dependency tree for reproducible installs with npm ci
└── .gitignore             # Excludes node_modules/ and .env from version control
```

---

## Example Request (`curl.exe`)

### Request
```PS
curl.exe --% -i -X POST http://localhost:3000/api/tasks -H "Content-Type: application/json" -d "{\"title\":\"Buy milk\"}"
```

### Response
```http
HTTP/1.1 201 Created
X-Powered-By: Express
Content-Type: application/json; charset=utf-8

{"id":5,"title":"Buy milk","completed":false}
```
