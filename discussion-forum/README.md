# 💬 DiscussHub - Full Stack Discussion Forum

A full-stack discussion forum built using the MERN Stack where users can create discussions, reply to questions, vote, receive notifications, and manage content through role-based access.

---

## 📌 Features

### Authentication
- User Registration
- User Login
- JWT Authentication
- Refresh Token
- Protected Routes

### Discussion Forum
- Create Thread
- View All Threads
- Search Threads
- Pagination
- View Thread Details
- Edit/Delete Own Thread

### Replies
- Post Reply
- Edit Reply
- Delete Reply
- Accept Answer

### Voting
- Upvote Thread
- Downvote Thread

### Notifications
- Real-time Notifications using Socket.IO
- Notification Bell
- Mark Notifications as Read

### Admin Features
- Admin Dashboard
- View Users
- Update User Role
- Delete Users
- Delete Any Thread/Reply

### Moderator Features
- Delete Threads
- Delete Replies

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- CSS3
- React Toastify
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Socket.IO
- Cookie Parser
- CORS

---

## 📂 Project Structure

```
Frontend
│
├── components
├── pages
├── services
├── socket.js
└── App.jsx

Backend
│
├── controllers
├── middleware
├── models
├── routes
├── utils
└── server.js
```

---

## ⚙ Installation

### Backend

```bash
cd backend

npm install

npm run dev
```

Backend runs on

```
http://localhost:5000
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## Environment Variables

Create a `.env` file inside backend.

```
PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret

REFRESH_SECRET=your_refresh_secret
```

---

## API Routes

### Authentication

```
POST /api/auth/register

POST /api/auth/login

GET /api/auth/profile

POST /api/auth/logout
```

### Threads

```
GET /api/threads

POST /api/threads

PUT /api/threads/:id

DELETE /api/threads/:id
```

### Replies

```
GET /api/replies/:threadId

POST /api/replies/:threadId

PUT /api/replies/:replyId

DELETE /api/replies/:replyId

PUT /api/replies/accept/:replyId
```

### Votes

```
POST /api/votes/:threadId
```

### Notifications

```
GET /api/notifications

PUT /api/notifications/:id
```

### Admin

```
GET /api/admin/users

PUT /api/admin/users/:id/role

DELETE /api/admin/users/:id
```

---

## Future Improvements

- Image Uploads
- Markdown Editor
- User Avatars
- Dark Mode
- Email Notifications

---

## Author

Kutbuddin Shaikh

BCA Final Year

MES Vasant Joshi College

Goa
