# API Analysis: Smart Task Management REST API

## Assignment Interpretation
The goal of this project is to build a robust, production-ready REST API for task management using Node.js and Express.js. The focus is on backend fundamentals, including request/response handling, input validation, middleware implementation, and local data persistence without the use of external databases. This API will serve as the backend for a Task Dashboard.

## Functional Requirements
- **Task Management**: Users should be able to create, retrieve, update, toggle completion status, and delete tasks.
- **Persistence**: Data must be stored in a local `tasks.json` file and survive server restarts.
- **Logging**: Every request to the server must be logged with its method, route, and timestamp.
- **Validation**: Incoming request bodies for creating and updating tasks must be validated for presence and length of fields.
- **Error Handling**: The API must provide consistent, structured error responses for malformed requests, invalid IDs, and internal server errors.

## API Requirements
- **Endpoints**:
    - `GET /api/tasks`: Retrieve all tasks.
    - `GET /api/tasks/:id`: Retrieve a specific task by ID.
    - `POST /api/tasks`: Create a new task.
    - `PUT /api/tasks/:id`: Update an existing task (full update).
    - `PATCH /api/tasks/:id/toggle`: Toggle the completion status of a task.
    - `DELETE /api/tasks/:id`: Delete a task.
- **Data Model**:
    - `id`: UUID (string)
    - `title`: String (required, min length, max length)
    - `description`: String (optional)
    - `completed`: Boolean (default: false)
    - `createdAt`: ISO Timestamp (string)

## Validation Strategy
- **Title**: Required, string, minimum 3 characters, maximum 100 characters.
- **Description**: String, maximum 500 characters.
- **ID**: Must be a valid UUID format (or verified against existing data).
- **Malformed JSON**: Global error handling for invalid JSON bodies.
- **Status Codes**: 
    - `200 OK` for successful retrievals, updates, and deletions.
    - `201 Created` for successful resource creation.
    - `400 Bad Request` for validation failures or malformed input.
    - `404 Not Found` for requests to non-existent tasks or routes.
    - `500 Internal Server Error` for unexpected server issues.
