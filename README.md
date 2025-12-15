# Employee Leave Management System

This repository contains two parts:

- /server — Node.js + Express backend (MongoDB), includes seeder to create an Admin account.
- /client — Minimal React frontend (Vite) to demonstrate login, apply leave, and admin approval flows.

Setting up the Admin account (important for evaluation)

1. Copy .env.example to .env inside the /server folder and confirm or set the following values:

   ADMIN_EMAIL=admin@example.com
   ADMIN_PASSWORD=Admin@123
   MONGO_URI=mongodb://localhost:27017/employee_leave_db
   JWT_SECRET=change_this_secret

2. From the repository root, install backend dependencies and run the seeder:

   PowerShell commands:
   cd .\server
   npm install
   npm run seed:admin

   The seeder creates the Admin user only if an account with the admin email does not already exist. The command prints the credentials it created. Default credentials are shown above.

Run the backend

   PowerShell commands:
   cd .\server
   npm run dev

Run the client (in a separate terminal)

   PowerShell commands:
   cd .\client
   npm install
   npm run dev

Notes

- Backend endpoints are documented in /server/README.md.
- The Admin account is created by /server/seed/adminSeeder.js and can be customized via .env.
- If you want me to run a smoke test (install, seed, start server, and test login), tell me to "run smoke test" and I'll execute it and report results.
