# EyeROV Equipment Tracker

A full-stack equipment management and monitoring application built as part of the EyeROV assignment.

## Features

- Add new equipment.
- View all registered equipment.
- Update equipment information.
- Delete equipment.
- Track equipment status:
  - AVAILABLE
  - IN_USE
  - MAINTENANCE
- Real-time equipment updates using WebSocket.
- REST API integration.
- PostgreSQL database.
- Docker-based application setup.

## Technology Stack

**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- Maven
- WebSocket

**Frontend**
- React
- Vite
- JavaScript
- Axios
- STOMP WebSocket Client
- CSS

**Database**
- PostgreSQL

**Deployment**
- Docker
- Docker Compose

## Project Structure

```text
equipment-tracker_full/
│
├── equipment-tracker_backend/
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
│
├── equipment-tracker_frontend/
│   └── equipment-tracker/
│       ├── src/
│       ├── Dockerfile
│       └── package.json
│
├── docker-compose.yml
└── README.md
```

## Application URLs

When running locally with Docker:

- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- WebSocket: ws://localhost:8080/ws

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/equipment | Add equipment |
| GET | /api/equipment | Get all equipment |
| GET | /api/equipment/{id} | Get equipment by ID |
| PUT | /api/equipment/{id} | Update equipment |
| DELETE | /api/equipment/{id} | Delete equipment |

## Run Using Docker

### Prerequisites

- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd equipment-tracker_full
```

### 2. Build the backend image

```bash
cd equipment-tracker_backend
docker build -t eyerov-backend .
```

### 3. Build the frontend image

```bash
cd ../equipment-tracker_frontend/equipment-tracker
docker build -t eyerov-frontend .
```

### 4. Start the application

```bash
cd ../..
docker compose up -d
```

### 5. Access the application

Open:

http://localhost:3000

## Real-Time Communication

The application uses WebSocket communication through Spring Boot.

Endpoint:

```text
/ws
```

Topic:

```text
/topic/equipment
```

When equipment is added, updated or deleted, the backend broadcasts an event to connected frontend clients. The equipment list refreshes automatically.

## Database

Database: `equipment_tracker`

Database engine: PostgreSQL

The application uses Docker Compose to start PostgreSQL and persist database data through a Docker volume.

## Testing

The application supports testing of:

- Equipment creation
- Equipment listing
- Equipment updates
- Equipment deletion
- Real-time updates across multiple browser tabs

Sample equipment records can be created through the application interface.

## Author

Developed as part of the EyeROV Equipment Tracker assignment.
