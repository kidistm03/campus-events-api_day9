# Campus Events API – Day 9

A RESTful API built with NestJS and TypeScript for managing campus events and sessions.

This project demonstrates four important NestJS concepts:

* Middleware
* Guards
* Interceptors
* Pipes and Validation

## 1. Technologies Used

* NestJS
* TypeScript
* Node.js
* Express
* class-validator
* class-transformer
* RxJS
* Jest

## 2. Project Features

### Request Logger Middleware
Logs the HTTP method and requested URL for incoming requests.

Example:

```text
GET /api/events
POST /api/events
```

### API Key Guard
Protects the event creation endpoint.

* Correct API key: allows the request.
* Missing API key: returns 401 Unauthorized.
* Incorrect API key: returns 401 Unauthorized.

Required request header:

```text
x-api-key: campus-events-secret
```

### Execution Time Interceptor
Measures how long a request takes to execute and displays the duration in milliseconds in the terminal.

Example:

```text
Request execution time: 5ms
```

### DTO and ValidationPipe
Validates incoming event data before it reaches the controller.

The event DTO validates:

| Field | Validation |
| :--- | :--- |
| title | Must be a non-empty string |
| description | Must be a non-empty string |
| location | Must be a non-empty string |
| eventDate | Must be a valid date |
| category | Must be a non-empty string |
| isPublished | Must be a boolean |

Invalid data returns 400 Bad Request.

## 3. Installation and Setup

### Requirements
* Node.js
* npm
* Git

### Clone the repository

```bash https://github.com/kidistm03/campus-events-api_day9.git
```

### Open the project

```bash
cd campus-events-api_day9
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run start:dev
```

The API runs at:

```text
http://localhost:3000/api
```

## 4. API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | /api | Welcome endpoint |
| GET | /api/events | Get all events |
| GET | /api/events/upcoming | Get upcoming events |
| GET | /api/events/:id | Get one event |
| POST | /api/events | Create an event |
| GET | /api/events/:id/sessions | Get event sessions |
| GET | /api/events/:id/sessions/:sessionId | Get one session |

### Event Query Parameters
The events endpoint supports:

* category
* location
* isPublished
* sortBy
* order
* page
* limit

Example:

```text
GET /api/events?category=technology&page=1&limit=5
```

## 5. Creating an Event

Endpoint:

```text
POST http://localhost:3000/api/events
```

Request Headers:

```text
Content-Type: application/json
x-api-key: campus-events-secret
```

Request Body:

```json
{
  "title": "Backend Workshop",
  "description": "Learn NestJS",
  "location": "Main Hall",
  "eventDate": "2027-02-10T09:00:00.000Z",
  "category": "technology",
  "isPublished": true
}
```

A successful request returns the created event.

### Testing API Key Protection

| Test | Expected Result |
| :--- | :--- |
| Correct API key | Event creation succeeds |
| Missing API key | 401 Unauthorized |
| Incorrect API key | 401 Unauthorized |

### Testing Validation
Try sending an empty title:

```json
{
  "title": "",
  "description": "Learn NestJS",
  "location": "Main Hall",
  "eventDate": "2027-02-10T09:00:00.000Z",
  "category": "technology",
  "isPublished": true
}
```

Expected result:

```text
400 Bad Request
```

## 6. Data Storage

This project uses in-memory storage.

This means event data is stored temporarily while the application is running. Data may reset when the server restarts.

No external database is required.

## 7. Testing

Run the automated tests:

```bash
npm test -- --runInBand
```

Run the production build:

```bash
npm run build
```

## 8. Project Structure

```text
campus-events-api_day9/
│
├── src/
│   ├── common/
│   │   ├── middleware/
│   │   │   └── logger.middleware.ts
│   │   ├── guards/
│   │   │   └── api-key.guard.ts
│   │   └── interceptors/
│   │       └── response-time.interceptor.ts
│   │
│   ├── events/
│   │   ├── dto/
│   │   │   └── create-event.dto.ts
│   │   ├── interfaces/
│   │   ├── events.controller.ts
│   │   ├── events.service.ts
│   │   └── events.module.ts
│   │
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
│
├── test/
├── package.json
├── package-lock.json
└── README.md
```

## 9. Learning Outcomes

After completing this project, I practiced how to:

* Create and register NestJS middleware.
* Protect routes using guards.
* Measure request execution time using interceptors.
* Create DTOs for incoming request data.
* Validate data using class-validator.
* Configure a global ValidationPipe.
* Test NestJS applications using Jest.

