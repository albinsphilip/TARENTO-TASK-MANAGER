# Task Manager

A simple but effective task management application built with React and Spring Boot. This project helps you organize and track your tasks with deadlines and categories.

## What's Inside

This is a full-stack application with three main components:

- **Frontend**: React app with Vite for fast development
- **Backend**: Spring Boot REST API
- **Database**: PostgreSQL for data persistence

## Features

- Create and manage tasks with names and deadlines
- Organize tasks by categories
- Simple, clean interface for easy task tracking
- RESTful API for task operations

## Tech Stack

**Frontend:**
- React 18
- Vite for build tooling
- Axios for API calls

**Backend:**
- Spring Boot 3.3
- Spring Data JPA
- PostgreSQL driver
- Maven for dependency management

**Database:**
- PostgreSQL

## Getting Started

### Prerequisites

Make sure you have these installed:
- Java 17 or higher
- Node.js and npm
- PostgreSQL
- Maven (or use the included wrapper)

### Database Setup

1. Start PostgreSQL and run the schema file:
```sql
psql -U your_username -f database/schema.sql
```

2. Update your database connection in `backend/taskManager/src/main/resources/application.properties`

### Running the Backend

```bash
cd backend/taskManager
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080`

### Running the Frontend

```bash
cd frontend-v1
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Documentation

The backend provides a RESTful API for task management. All endpoints return JSON responses.

**Base URL:** `http://localhost:8080`

### Get All Tasks
```
GET /api/tasks
```
**Description:** Retrieves all tasks from the database  
**Response:** Array of task objects

**Example Response:**
```json
[
  {
    "id": 1,
    "name": "Complete project documentation",
    "deadline": "2025-07-20",
    "category": "Work",
    "createdAt": "2025-07-16T10:30:00"
  }
]
```

### Create New Task
```
POST /api/tasks
```
**Description:** Creates a new task  
**Content-Type:** `application/json`

**Request Body:**
```json
{
  "name": "Task name",
  "deadline": "2025-07-20",
  "category": "Work"
}
```

**Response:** Created task object with generated ID

### Update Task
```
PUT /api/tasks/{id}
```
**Description:** Updates an existing task by ID  
**Content-Type:** `application/json`

**Request Body:**
```json
{
  "name": "Updated task name",
  "deadline": "2025-07-25",
  "category": "Personal"
}
```

**Response:** Updated task object

### Delete Task
```
DELETE /api/tasks/{id}
```
**Description:** Deletes a task by ID  
**Response:** No content (204 status)

## Project Structure

```
├── backend/taskManager/     # Spring Boot application
├── frontend-v1/            # React application
├── database/               # Database schema
└── README.md              # This file
```

## Development Notes

- CORS is configured to allow requests from the frontend
- The backend uses JPA for database operations
- Tasks include automatic timestamp creation
- Frontend uses modern React hooks and functional components

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

---
