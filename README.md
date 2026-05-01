# Task App Project

A full-stack task management application with separate **User** and **Admin** roles.

> **Note:** This is a simple implementation built for Round 0.

---

## How to Run the Application

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
docker compose up --build
```

### Access

Open your browser and navigate to:

```
http://localhost:3000
```

---

## Features

### 1. Register an Account

Create a new account using your credentials (full name, email, and password) and select a role.

**Available roles:**

- User
- Admin

![Register Page](images/register.png)

### 2. Login

After registration, log in using your credentials.

![Login Page](images/login.png)

### 3. User Dashboard

Once logged in as a User, you can:

- Add new tasks
- Update existing tasks
- Delete tasks
- Mark tasks as completed

![User Dashboard](images/user_a.png)
![User Dashboard](images/user_b.png)

### 4. Admin Dashboard

Once logged in as an Admin, you have the same task management capabilities as a regular user:

- Add tasks
- Update existing tasks
- Delete tasks
- Mark tasks as completed

![Admin Dashboard](images/admin.png)

### 5. Admin Panel

Admins have access to an additional **Admin Panel** via a dedicated button in the dashboard.

The Admin Panel provides:

- Total number of tasks created
- Total number of completed tasks
- Total number of registered users
- Detailed information on all tasks

![Admin Panel](images/admin_panel.png)

---

## Tech Stack

### Frontend

- React
- TypeScript
- Tailwind CSS
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Redis
- Zod
- Docker

---

## Potential Improvements

- **Pagination** — Add `limit` and `skip` parameters to avoid loading all tasks at once.
- **Rate Limiting** — Protect the API from abuse using `express-rate-limit` with Redis as the store.
- **Database Connection Pooling** — Configure `maxPoolSize` and `minPoolSize` in the MongoDB connection URI.
- **Cache Invalidation** — Clear the Redis cache whenever tasks are created, updated, or deleted.
- **Horizontal Scaling** — Use Node.js clustering, Docker, and an Nginx reverse proxy to support multiple instances.