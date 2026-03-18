# Task Management System Backend

A clean, industry-standard backend for a Task Management System built with Node.js, Express.js, and MongoDB.

## Features

- Create, read, update, and delete tasks
- Task status management with strict transition rules
- Filtering, search, and pagination for task retrieval
- Input validation and error handling
- CORS enabled
- Environment-based configuration

## API Endpoints

### POST /tasks
Create a new task.

**Request Body:**
```json
{
  "title": "Task Title",
  "description": "Task Description",
  "priority": "low|medium|high"
}
```

### GET /tasks
Fetch tasks with optional filtering, search, and pagination.

**Query Parameters:**
- `status`: Filter by status (todo, in-progress, completed)
- `priority`: Filter by priority (low, medium, high)
- `search`: Search in title (case-insensitive)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 50)

### PUT /tasks/:id
Update task status with strict transition rules.

**Request Body:**
```json
{
  "status": "in-progress|completed"
}
```

### DELETE /tasks/:id
Delete a task.

## Response Format

All responses follow this format:
```json
{
  "flag": 1, // 1 for success, 0 for failure
  "message": "Descriptive message",
  "data": {}, // Response data or null
  "err": null // Error object or null
}
```

## Setup

1. Ensure MongoDB is running locally or update `MONGO_URI` in `.env`
2. Install dependencies: `npm install`
3. Start the server: `npm run dev`

## Project Structure

```
backend/
├── config/
│   └── database.js
├── controllers/
│   └── taskController.js
├── middlewares/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── utils/
├── .env
├── index.js
└── package.json
```