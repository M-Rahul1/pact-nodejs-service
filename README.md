# Node.js Provider Service

A simple Express.js REST API that serves as the provider in Pact contract testing.

## API Endpoints

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create a new user
- `GET /health` - Health check

## Setup

```bash
npm install
```

## Run

```bash
npm start
```

The service will run on `http://localhost:3000`

## Test

```bash
# Run Pact provider verification
npm run test:pact
```
