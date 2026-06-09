# API Plan: Smart Task Management REST API

## Architecture
The application follows a modular structure to ensure maintainability and scalability:
- **`src/app.js`**: Entry point, configures Express, attaches global middleware, and connects routes.
- **`src/routes/`**: Defines the endpoints and maps them to controllers.
- **`src/controllers/`**: Contains the business logic for each route.
- **`src/middleware/`**: Contains custom middleware for logging, validation, and error handling.
- **`src/data/`**: Acts as the data store (JSON file).
- **`src/utils/`**: Helper functions for file I/O and ID generation.

## Request Flow
1. **Client Request**: A client sends an HTTP request to an endpoint.
2. **Logger Middleware**: Records the request details (method, path, time).
3. **Route Match**: Express identifies the correct route handler.
4. **Validation Middleware** (for POST/PUT/PATCH): Validates the request body against the data model. If validation fails, returns `400 Bad Request`.
5. **Controller**: Executes the business logic (e.g., reading from or writing to `tasks.json`).
6. **Response**: The controller sends back the appropriate JSON response and status code.
7. **Error Middleware**: If any error occurs during the flow, the centralized error handler captures it and returns a formatted `500` (or other appropriate) error.

## Middleware Flow
- **Request In**
- **Logger**: `(req, res, next) => { console.log(...); next(); }`
- **JSON Parser**: `express.json()`
- **Validator**: (Optional per route) Checks `req.body`
- **Controller Logic**: Interacts with `tasks.json`
- **Error Handler**: `(err, req, res, next) => { ... }` (last in stack)

## Persistence Logic
A utility module `src/utils/storage.js` will handle asynchronous reading and writing to `src/data/tasks.json` using the `fs/promises` module. This ensures that the data is persisted correctly and that I/O operations don't block the event loop.
