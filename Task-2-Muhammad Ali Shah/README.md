# Smart Task Management REST API

## Overview
This is a professional RESTful API built with Node.js and Express.js for managing tasks. It features local JSON persistence, robust validation, centralized error handling, and comprehensive logging. This API is designed to power a modern Task Dashboard.

## Features
- **Full CRUD Operations**: Create, Read, Update, and Delete tasks.
- **Task Toggling**: Easily switch the completion status of a task.
- **Data Persistence**: Tasks are stored in `src/data/tasks.json`, ensuring data remains after server restarts.
- **Request Validation**: Ensures data integrity with strict validation for task titles and descriptions.
- **Logging**: Automatically logs all incoming requests with timestamps, methods, and routes.
- **Error Handling**: Centralized middleware for consistent and structured error responses.

## Architecture
- **Express.js**: Fast, unopinionated, minimalist web framework.
- **Modular Design**: Separated controllers, routes, middleware, and utilities for clean code.
- **Asynchronous I/O**: Efficient file operations using `fs/promises`.
- **UUID**: Secure and unique identifiers for each task.

## Installation
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   For development with hot-reloading:
   ```bash
   npm run dev
   ```

## Usage
The API will be available at `http://localhost:3000`. You can use tools like Postman or cURL to interact with the endpoints.

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Service health/uptime check |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| PATCH | `/api/tasks/:id/toggle` | Toggle task completion status |
| DELETE | `/api/tasks/:id` | Delete a task |

## Error Responses
All errors — validation (400), not found (404), malformed JSON (400), and
server errors (500) — return the **same consistent shape**:

```json
{
  "error": {
    "status": 404,
    "message": "Task not found"
  }
}
```

## Validation Rules
- **Title**: 
  - Required
  - Minimum 3 characters
  - Maximum 100 characters
- **Description**:
  - Optional
  - Maximum 500 characters

## Example Requests

### Create a Task
```bash
curl -X POST http://localhost:3000/api/tasks \
     -H "Content-Type: application/json" \
     -d '{"title": "Complete Project 2", "description": "Finish the API implementation"}'
```

### Toggle Task Status
```bash
curl -X PATCH http://localhost:3000/api/tasks/:id/toggle
```

## Testing
The project uses Jest and Supertest for API testing, covering CRUD operations,
all validation rules, the consistent error shape, malformed-JSON handling,
unknown routes, and 404 cases (20 tests total).
To run the tests:
```bash
npm test
```

To run the linter:
```bash
npm run lint
```
