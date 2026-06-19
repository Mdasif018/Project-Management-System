# Project Management System (Full-Stack)

A production-grade, internship-assessment-ready full-stack application built using Next.js (App Router), Tailwind CSS, Node.js (Express), PostgreSQL, and Prisma ORM.

## Architecture

This application consists of:
- **Frontend**: Next.js 14, Tailwind CSS, React Hook Form, Zod validation, Axios, and React Context for state management.
- **Backend**: Node.js, Express, Prisma ORM, Zod, JWT authentication, Bcrypt password hashing.
- **Database**: PostgreSQL database.
- **Containerization**: Docker and Docker Compose for easy setup.

## Features Built
- **Authentication**: Secure JWT stored in HttpOnly cookies, Bcrypt for passwords, rate-limiting on endpoints.
- **Project Management**: Full CRUD, status tracking, timeline management.
- **Task Management**: Full CRUD, priority handling, marking as completed, project associations.
- **Security Check**: Role-safe ownership checks. Users can only access their own projects and tasks.
- **Dashboard**: Real-time aggregation of task status, upcoming tasks, and recent projects.

## Setup Instructions

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### Quick Start (Dockerized)

The easiest way to run the entire stack (Database + Backend + Frontend) and automatically run migrations and database seeding is to use Docker Compose:

1. Copy `.env` examples to actual `.env` files:
   - Copy `backend/.env.example` -> `backend/.env`
   - Copy `frontend/.env.local.example` -> `frontend/.env.local`

2. Build and start the containers from the root directory:
   ```bash
   docker-compose up --build
   ```

3. Open your browser:
   - **Frontend**: `http://localhost:3000`
   - **Backend API**: `http://localhost:5000`
   - *Note: The backend automatically handles Prisma generation, migrations, and database seeding upon startup.*

### Login Details

A sample user is automatically created during database seeding:
- **Email**: `demo@example.com`
- **Password**: `password123`

---

## Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    User ||--o{ Project : creates
    User ||--o{ Task : owns
    Project ||--o{ Task : contains

    User {
        String id PK
        String fullName
        String email UK
        String password
        DateTime createdAt
        DateTime updatedAt
    }

    Project {
        String id PK
        String name
        String description
        Enum status "NOT_STARTED, IN_PROGRESS, COMPLETED"
        DateTime startDate
        DateTime endDate
        String userId FK
        DateTime createdAt
        DateTime updatedAt
    }

    Task {
        String id PK
        String name
        String description
        Enum priority "LOW, MEDIUM, HIGH"
        Enum status "PENDING, IN_PROGRESS, COMPLETED"
        DateTime dueDate
        String projectId FK
        String userId FK
        DateTime createdAt
        DateTime updatedAt
    }
```
