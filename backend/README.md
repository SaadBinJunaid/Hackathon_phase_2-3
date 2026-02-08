---
title: Todo API Backend
emoji: 📝
colorFrom: blue
colorTo: purple
sdk: docker
app_port: 7860
---

# Todo API Backend

FastAPI backend with JWT authentication and multi-tenant todo management.

## Features

- JWT-based authentication
- User registration and login
- Multi-tenant todo management
- PostgreSQL database with async support
- CORS enabled for frontend integration

## Environment Variables

Required environment variables (set in Hugging Face Space settings):

- `DATABASE_URL`: PostgreSQL connection string
- `JWT_SECRET`: Secret key for JWT token generation
- `CORS_ORIGINS`: Comma-separated list of allowed origins (default: *)

## API Endpoints

- `GET /health` - Health check endpoint
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /todos` - Get user's todos
- `POST /todos` - Create new todo
- `PUT /todos/{id}` - Update todo
- `DELETE /todos/{id}` - Delete todo
