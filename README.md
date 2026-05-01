Team Task Manager Application

This project is a simple team task management web application. The goal of this project is to allow users to create projects, assign tasks, and track progress within a team.

The application supports two types of users:
- Admin
- Member

Admins can create projects, add members, and manage tasks.  
Members can view and update only the tasks assigned to them.

----------------------------------------

Features

1. User Authentication
Users can sign up with name, email, password, and role.
Login is secured using JWT authentication.

2. Project Management
Admin can create projects.
Admin can add members to a project.

3. Task Management
Tasks can be created with title, description, due date, priority, and assigned user.
Task status can be updated (To Do, In Progress, Done).

4. Dashboard
Shows total tasks, completed tasks, and overdue tasks.

5. Role-Based Access
Admin has full control.
Members have limited access only to their tasks.

----------------------------------------

Tech Stack

Backend:
- Node.js
- Express.js

Database:
- SQLite (file-based SQL database)

Frontend:
- HTML
- CSS
- JavaScript

Authentication:
- JWT (JSON Web Token)

----------------------------------------

How to Run Locally

1. Clone the repository
2. Open terminal inside project folder

3. Install dependencies:
   npm install

4. Run the server:
   node server.js

5. Open browser:
   http://localhost:3000

----------------------------------------

Deployment

This project is deployed using Railway.
The app is publicly accessible using the generated Railway domain.

----------------------------------------

Notes

- SQLite is used for simplicity and quick setup.
- Data may reset after redeploy since it is file-based.
- The project focuses on functionality and full-stack integration.

----------------------------------------

Author

Mohammed Abdul Rasheed Khalid
