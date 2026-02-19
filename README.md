# Fullstack Auth Backend

A Node.js + Express authentication backend using MySQL (XAMPP) for local development.

## Features
- User registration
- User login
- Password hashing using bcrypt
- JWT authentication
- Protected routes
- MySQL database connection

## Tech Stack
- Node.js
- Express
- MySQL (mysql2)
- XAMPP (for local MySQL server)
- bcrypt
- jsonwebtoken

## Setup

1. Clone the repository
2. Run:

   npm install

3. Open XAMPP and start:
   - Apache
   - MySQL

4. Open phpMyAdmin and create a database called:

   auth_db

5. Make sure your MySQL connection in db.js matches:

   host: "localhost"
   user: "root"
   password: ""
   database: "auth_db"

6. Start the server:

   npm start

The server should now be running on:
http://localhost:5000 (or your configured port)

## Author
blessing-dev-ux