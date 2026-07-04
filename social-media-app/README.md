# Social Media Mini App (Twitter Lite)

## Overview

A full-stack social media web application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). The application allows users to register, log in, create posts, upload images, like posts, comment on posts, follow other users, and receive notifications.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* User Logout

### Posts

* Create Posts
* View Posts Feed
* Upload Images with Posts
* Like / Unlike Posts
* Comment on Posts

### User Profile

* View User Profile
* View Followers Count
* View Following Count
* View User Posts

### Social Features

* Follow Users
* Unfollow Users
* User Relationship Management

### Notifications

* Like Notifications
* Follow Notifications
* Comment Notifications

### Media Upload

* Image Upload Support using Multer
* Local File Storage

---

## Technologies Used

### Frontend

* React.js
* React Router DOM
* Axios
* CSS3

### Backend

* Node.js
* Express.js
* JWT Authentication
* Multer

### Database

* MongoDB
* Mongoose

---

## Project Structure

```
social-media-app/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── services/
│   │   ├── context/
│   │   └── assets/
│   │
│   ├── public/
│   └── package.json
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd social-media-app
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file:

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

Run Backend:

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Run Frontend:

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## API Endpoints

### Authentication

| Method | Endpoint           | Description   |
| ------ | ------------------ | ------------- |
| POST   | /api/auth/register | Register User |
| POST   | /api/auth/login    | Login User    |
| GET    | /api/auth/profile  | Get Profile   |

### Posts

| Method | Endpoint               | Description      |
| ------ | ---------------------- | ---------------- |
| POST   | /api/posts             | Create Post      |
| GET    | /api/posts             | Get All Posts    |
| PUT    | /api/posts/:id/like    | Like/Unlike Post |
| PUT    | /api/posts/:id/comment | Comment on Post  |
| GET    | /api/posts/user/:id    | Get User Posts   |

### Users

| Method | Endpoint              | Description          |
| ------ | --------------------- | -------------------- |
| GET    | /api/users            | Get All Users        |
| PUT    | /api/users/follow/:id | Follow/Unfollow User |

### Notifications

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| GET    | /api/notifications | Get Notifications |

---

## Database Models

### User

* name
* email
* password
* followers
* following

### Post

* user
* text
* image
* likes
* comments

### Notification

* sender
* receiver
* type
* createdAt

---

## Assignment Requirements Covered

* User Authentication
* Frontend Feed and Profile
* Backend APIs for Posts and Follow System
* Image Upload Support
* Notification System
* Database Relationships
* Responsive User Interface

---

## Future Enhancements

* Cloudinary Integration
* Real-Time Notifications
* User Avatars
* Post Editing
* Post Deletion
* Search Users
* Real-Time Chat

---

## Author

Kutbuddin Shaikh

Full-Stack Development Project: Social Media Mini App (Twitter Lite)
