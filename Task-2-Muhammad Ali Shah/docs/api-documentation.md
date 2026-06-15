# API Documentation: Smart Task Management REST API

## Base URL
`http://localhost:3000/api`

## Endpoints

### 1. Get All Tasks
- **URL**: `/tasks`
- **Method**: `GET`
- **Success Response**:
    - **Code**: `200 OK`
    - **Content**: `[{ "id": "uuid", "title": "Task 1", "description": "...", "completed": false, "createdAt": "..." }, ...]`

### 2. Get Task by ID
- **URL**: `/tasks/:id`
- **Method**: `GET`
- **Success Response**:
    - **Code**: `200 OK`
    - **Content**: `{ "id": "uuid", "title": "Task 1", "description": "...", "completed": false, "createdAt": "..." }`
- **Error Response**:
    - **Code**: `404 Not Found`
    - **Content**: `{ "error": { "status": 404, "message": "Task not found" } }`

### 3. Create Task
- **URL**: `/tasks`
- **Method**: `POST`
- **Data Params**:
    - `title`: String (Required, 3-100 chars)
    - `description`: String (Optional, max 500 chars)
- **Success Response**:
    - **Code**: `201 Created`
    - **Content**: `{ "id": "uuid", "title": "Task 1", "description": "...", "completed": false, "createdAt": "..." }`
- **Error Response**:
    - **Code**: `400 Bad Request`
    - **Content**: `{ "error": "Title is required and must be at least 3 characters long" }`

### 4. Update Task
- **URL**: `/tasks/:id`
- **Method**: `PUT`
- **Data Params**:
    - `title`: String (Required, 3-100 chars)
    - `description`: String (Optional, max 500 chars)
    - `completed`: Boolean (Optional)
- **Success Response**:
    - **Code**: `200 OK`
    - **Content**: `{ "id": "uuid", "title": "Updated Task", "description": "...", "completed": true, "createdAt": "..." }`

### 5. Toggle Task Status
- **URL**: `/tasks/:id/toggle`
- **Method**: `PATCH`
- **Success Response**:
    - **Code**: `200 OK`
    - **Content**: `{ "id": "uuid", "title": "Task 1", "description": "...", "completed": true, "createdAt": "..." }`

### 6. Delete Task
- **URL**: `/tasks/:id`
- **Method**: `DELETE`
- **Success Response**:
    - **Code**: `200 OK`
    - **Content**: `{ "message": "Task deleted successfully" }`

## Error Examples

### Validation Error
```json
{
  "error": "Title must be at least 3 characters long"
}
```

### Not Found Error
```json
{
  "error": {
    "status": 404,
    "message": "Task not found"
  }
}
```
