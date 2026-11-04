# Backend Architecture

This document explains the backend directory structure, the responsibility of each component, and the conventions developers should follow when contributing.

## 1. Directory Structure

```text
server/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── app.ts
│   └── server.ts
│
├── docs/
│   └── architecture.md
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 2. Folder Responsibilities

### `config/`

Contains application configuration and external service initialization.

Examples:
- Database connection
- Environment configuration
- Third-party service configuration

### `controllers/`

Handles incoming HTTP requests and sends HTTP responses.

Responsibilities:
- Extract request parameters and body data.
- Call the appropriate service methods.
- Return appropriate HTTP status codes and responses.

Controllers should not contain complex business logic.

### `middleware/`

Contains reusable Express middleware functions.

Examples:
- Authentication
- Authorization
- Request validation
- Error handling
- Request logging

Middleware executes during the request-response lifecycle.

### `routes/`

Defines API endpoints and connects them to their corresponding controllers.

Responsibilities:
- Define HTTP methods and endpoint paths.
- Connect endpoints to controllers.
- Apply route-specific middleware.

Routes should remain focused on endpoint definitions rather than business logic.

### `services/`

Contains application business logic.

Responsibilities:
- Process application operations.
- Enforce business rules.
- Coordinate database operations.
- Handle reusable application logic.

Services should remain independent of Express request and response objects wherever practical.

## 3. Root Source Files

### `app.ts`

Responsible for configuring the Express application.

Responsibilities:
- Initialize Express.
- Register global middleware.
- Register API routes.
- Configure error-handling middleware.
- Export the configured application.

### `server.ts`

Responsible for starting the HTTP server.

Responsibilities:
- Load environment variables.
- Import the configured Express application.
- Start listening on the configured port.

Keeping application configuration separate from server startup makes the application easier to test and maintain.

## 4. Request Lifecycle

The intended request flow is:

```text
Client Request
      |
      v
    Routes
      |
      v
   Middleware
      |
      v
  Controller
      |
      v
   Service
      |
      v
   Database
      |
      v
   Response
```

Not every request needs every layer. For example, a simple health-check endpoint may not need a service or database interaction.

## 5. Development Conventions

### Naming

- Use `camelCase` for variables and functions.
- Use `PascalCase` for classes and types.
- Use descriptive file names.
- Use consistent naming for related files.

Examples:

```text
user.routes.ts
user.controller.ts
user.service.ts
auth.middleware.ts
```

### Separation of Concerns

Each layer should have a clear responsibility:

- Routes define where requests go.
- Middleware handles cross-cutting request processing.
- Controllers handle HTTP interaction.
- Services implement business logic.
- Config manages external dependencies and application configuration.

Avoid putting everything inside controllers or route files.

### Error Handling

Use consistent error handling across the application.

As the project grows, errors should be handled through centralized error-handling middleware rather than duplicated response logic in every controller.

### Environment Variables

All secrets and environment-specific configuration must be stored in `.env`.

Never hardcode credentials or commit actual environment secrets.

## 6. Adding New Features

When implementing a new feature:

1. Define its API endpoints inside the appropriate route file.
2. Create controller functions to handle incoming requests.
3. Implement business logic inside the corresponding service.
4. Add middleware when authentication, authorization, or validation is required.
5. Add configuration only when the feature requires external dependencies.

Keep related files organized by feature as the application grows.

## 7. Important Notes

This architecture describes the intended responsibilities of each layer. Not every folder needs to contain files immediately.

Introduce additional abstractions only when they provide a clear benefit to maintainability, testing, or code reuse.

Update this document whenever significant architectural decisions or conventions change.