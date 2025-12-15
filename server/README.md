# Employee Leave Management System - Backend

This is the backend for the Employee Leave Management System.

Tech: Node.js, Express, MongoDB (Mongoose), JWT, bcrypt

Quick start

1. Copy `.env.example` to `.env` and update values:

```
PORT=4000
MONGO_URI=mongodb://localhost:27017/employee_leave_db
JWT_SECRET=change_this_secret
JWT_EXPIRES_IN=1d
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin@123
```

2. Install dependencies

```
npm install
```

3. Seed an Admin account (uses ADMIN_EMAIL / ADMIN_PASSWORD from env or defaults)

```
npm run seed:admin
```

4. Start server

```
npm run dev
```

API endpoints

- POST /auth/login { email, password } -> { token, user }
- POST /leaves (Employee, auth header Bearer) { startDate, endDate, reason }
- GET /leaves/my-leaves (Employee)
- GET /leaves/all (Admin)
- PUT /leaves/:id/status (Admin) { status: "Approved" | "Rejected" }

Notes

- Passwords are hashed using bcrypt. Authentication uses JWT.
- The seeder will not overwrite an existing admin.
