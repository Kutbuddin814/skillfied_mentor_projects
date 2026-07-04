# MERN Real-Time Chat Application

## Project Overview

This project is a Real-Time Chat Application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js) with Socket.IO for real-time communication.

The application allows users to register, login, chat privately with other users, create groups, send group messages, view online users, and store chat history in MongoDB.

---

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Secure Logout

### Private Chat

* One-to-One Messaging
* Real-Time Communication using Socket.IO
* Message History Storage
* Message Timestamps
* Message Status (Sent, Delivered, Seen)

### Online Users

* Display Online Users
* Real-Time Online Status Indicator

### Group Chat

* Create Groups
* Add Members to Groups
* Group Messaging
* View Group Members
* Real-Time Group Communication
* Persistent Group Chat History

### Database Storage

* MongoDB Integration
* User Data Storage
* Message Storage
* Group Storage

---

## Technologies Used

### Frontend

* React.js
* React Router DOM
* Axios
* Socket.IO Client
* CSS

### Backend

* Node.js
* Express.js
* Socket.IO
* JWT Authentication
* Bcrypt.js

### Database

* MongoDB Atlas
* Mongoose

---

## Project Structure

```text
chat-app/
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── components/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Message.js
│   │   └── Group.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   ├── chatRoutes.js
│   │   └── groupRoutes.js
│   │
│   ├── server.js
│   └── package.json
│
└── README.md
```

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
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm start
```

---

### Frontend Setup

```bash
cd frontend

npm install
```

Run frontend:

```bash
npm run dev
```

---

## Socket.IO Events

### Private Chat

* join
* sendMessage
* receiveMessage

### Group Chat

* joinGroup
* sendGroupMessage
* receiveGroupMessage

### Online Users

* onlineUsers

---

## Database Collections

### Users

```json
{
  "_id": "",
  "name": "",
  "email": "",
  "password": ""
}
```

### Messages

```json
{
  "_id": "",
  "sender": "",
  "receiver": "",
  "groupId": "",
  "text": "",
  "status": "sent",
  "createdAt": ""
}
```

### Groups

```json
{
  "_id": "",
  "name": "",
  "members": []
}
```

---

## Screenshots

Include screenshots of:

1. Registration Page
2. Login Page
3. Private Chat
4. Online User Status
5. Group Creation
6. Group Chat
7. Group Members
8. MongoDB Collections

---

## Future Enhancements

* Typing Indicator
* File Sharing
* User Profile Pictures
* Group Admin Controls
* Delete Messages
* Push Notifications

---

## Conclusion

This project demonstrates the implementation of a complete MERN Stack Real-Time Chat Application using MongoDB, Express.js, React.js, Node.js, and Socket.IO. The application supports authentication, private messaging, group chats, online user tracking, and persistent message storage.
