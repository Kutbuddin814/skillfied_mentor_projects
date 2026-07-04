# Trello Lite - Task & Project Management Tool

## Overview

Trello Lite is a full-stack MERN application that helps teams manage projects and tasks using a Kanban-style board. The application supports authentication, role-based access control, drag-and-drop task management, real-time updates using Socket.IO, and email notifications.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes

### Project Management

* Create Projects
* View Projects
* Delete Projects (Admin Only)

### Task Management

* Create Tasks
* Edit Tasks
* Delete Tasks (Admin Only)
* Move Tasks between columns

### Drag and Drop Board

* Todo
* In Progress
* Done

### Role-Based Access Control

#### Admin

* Create Project
* Delete Project
* Create Task
* Edit Task
* Delete Task
* Move Task

#### Member

* View Projects
* Open Project Board
* Create Task
* Edit Task
* Move Task

### Real-Time Updates

* Socket.IO integration
* Task updates reflected instantly across multiple browser sessions

### Email Notifications

* Email sent when a task is created

---

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* React DnD
* Socket.IO Client
* CSS

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Socket.IO
* Nodemailer

---

## Project Structure

backend/

* config/
* controllers/
* middleware/
* models/
* routes/
* utils/
* server.js

frontend/

* src/

  * components/
  * pages/
  * services/
  * socket.js

---

## Database Collections

### Users

* name
* email
* password
* role

### Projects

* title
* description
* createdBy
* members

### Tasks

* title
* description
* status
* projectId

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside backend:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

REFRESH_SECRET=your_refresh_secret

EMAIL=your_email@gmail.com

EMAIL_PASS=your_gmail_app_password
```

---

## Usage

### Admin Workflow

1. Register/Login
2. Create Project
3. Open Board
4. Create Tasks
5. Move Tasks using Drag & Drop
6. Delete Tasks
7. Delete Projects

### Member Workflow

1. Login
2. View Projects
3. Open Board
4. Create Tasks
5. Move Tasks using Drag & Drop

---

## Socket.IO Demonstration

1. Open the same project in two browsers.
2. Create or move a task in Browser 1.
3. Browser 2 updates automatically without refresh.

---

## Email Demonstration

1. Create a task.
2. Email notification is sent automatically.
3. User receives task creation email.

---

## Assignment Objectives Achieved

* JWT Authentication
* Role-Based Access Control
* MongoDB Integration
* Project Management
* Task Management
* Drag-and-Drop Functionality
* Real-Time Updates using Socket.IO
* Email Notifications
* Responsive User Interface

---

## Future Enhancements

* Task Assignment to Members
* Project Analytics Dashboard
* Due Dates and Deadlines
* File Attachments
* Comments on Tasks
* Deployment on Cloud Platforms

---

## Author

Kutbuddin Shaikh

Full-Stack Development Project

Trello Lite - Task & Project Management Tool
