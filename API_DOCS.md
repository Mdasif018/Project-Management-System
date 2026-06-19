# API Documentation

Base URL: `http://localhost:5000/api`

All protected endpoints require an `HttpOnly` JWT cookie labeled `token` which is automatically set upon `/auth/login` or `/auth/register`. 

Alternatively, a `Bearer <token>` header can be provided.

---

## 1. Authentication Endpoints

### Register User
- **Method**: `POST`
- **Endpoint**: `/auth/register`
- **Public**: Yes
- **Body**:
  ```json
  {
    "fullName": "John Doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```

### Login User
- **Method**: `POST`
- **Endpoint**: `/auth/login`
- **Public**: Yes
- **Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```

### Logout User
- **Method**: `POST`
- **Endpoint**: `/auth/logout`
- **Public**: No (Requires Auth)

### Get Current User Profile
- **Method**: `GET`
- **Endpoint**: `/auth/me`
- **Public**: No (Requires Auth)

---

## 2. Project Endpoints

### List Projects
- **Method**: `GET`
- **Endpoint**: `/projects`
- **Query Params** (Optional): `page`, `limit`, `search`, `status`, `sortBy`, `sortOrder`
- **Description**: Returns a paginated list of projects owned by the authenticated user, complete with task aggregation stats.

### Create Project
- **Method**: `POST`
- **Endpoint**: `/projects`
- **Body**:
  ```json
  {
    "name": "New Project",
    "description": "Project details",
    "status": "NOT_STARTED", // optional
    "startDate": "2024-01-01T00:00:00.000Z", // optional
    "endDate": "2024-12-31T00:00:00.000Z" // optional
  }
  ```

### Get Project Details
- **Method**: `GET`
- **Endpoint**: `/projects/:id`
- **Description**: Returns project details along with a list of tasks inside the project. Validates ownership.

### Update Project
- **Method**: `PUT`
- **Endpoint**: `/projects/:id`
- **Body**: Partial updates allowed. Ownership validated.

### Delete Project
- **Method**: `DELETE`
- **Endpoint**: `/projects/:id`
- **Description**: Deletes a project and recursively deletes all associated tasks via database cascade constraints.

---

## 3. Task Endpoints

### List General Tasks
- **Method**: `GET`
- **Endpoint**: `/tasks`
- **Query Params**: Same as projects, with optional `priority` parameter.
- **Description**: Get all tasks across all projects for the authenticated user.

### Make Task
- **Method**: `POST`
- **Endpoint**: `/tasks`
- **Body**:
  ```json
  {
    "name": "Initial Setup",
    "description": "Scaffold the app",
    "priority": "HIGH", // optional, defaults to MEDIUM
    "status": "PENDING", // optional, defaults to PENDING
    "projectId": "clxxxxxxxxxxyyy", // Required
    "dueDate": "2024-01-15T00:00:00.000Z" // optional
  }
  ```

### Get Project Tasks
- **Method**: `GET`
- **Endpoint**: `/projects/:projectId/tasks`
- **Description**: Retrieves tasks scoped to a specific project.

### Complete Task Shortcut
- **Method**: `PATCH`
- **Endpoint**: `/tasks/:id/complete`
- **Description**: Quickly marks a task status as `COMPLETED`.

---

## 4. Dashboard Stats
- **Method**: `GET`
- **Endpoint**: `/dashboard/stats`
- **Description**: Aggregates total projects, tasks broken down by status and priority, and upcoming due tasks to populate the main dashboard charts and metrics.
