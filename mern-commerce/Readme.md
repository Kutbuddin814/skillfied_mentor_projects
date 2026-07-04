# MERN Commerce – Full Stack E-Commerce Application

## 📌 Project Overview

MERN Commerce is a full-stack e-commerce web application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js). The application allows users to browse products, add items to the cart, make secure payments using Razorpay, place orders, and track order status. An Admin Panel is also provided for managing products and customer orders.

---

## 🚀 Features

### User Features
- User Registration
- User Login with JWT Authentication
- Product Catalog
- Product Search
- Add to Cart
- Update Cart Quantity
- Remove Products from Cart
- Checkout System
- Razorpay Payment Gateway Integration
- Order History
- Track Order Status
- Secure Logout

### Admin Features
- Admin Login
- Add New Products
- Edit Existing Products
- Delete Products
- View All Orders
- Update Order Status
  - Pending
  - Processing
  - Shipped
  - Delivered

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios
- Context API
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (JSON Web Token)
- bcryptjs

### Payment Gateway
- Razorpay

---

## 📂 Project Structure

```bash
MERN-COMMERCE
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── server.js
│   └── .env
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── pages
│   │   ├── services
│   │   └── App.jsx
│   └── vite.config.js
│
└── README.md
```

---

## 🗄️ Database Schema

### User Collection

```javascript
{
  name: String,
  email: String,
  password: String,
  role: "admin" | "member",
  refreshToken: String
}
```

### Product Collection

```javascript
{
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  stock: Number
}
```

### Order Collection

```javascript
{
  user: ObjectId,
  orderItems: [
    {
      product: ObjectId,
      name: String,
      quantity: Number,
      price: Number
    }
  ],
  totalPrice: Number,
  isPaid: Boolean,
  status: String
}
```

---

## 🔐 Authentication Flow

1. User registers an account.
2. Password is encrypted using bcryptjs.
3. User logs in.
4. JWT Access Token is generated.
5. Protected routes require a valid JWT token.
6. Role-based access is implemented for admin functionality.

---

## 💳 Payment Flow

```text
User Login
      ↓
Browse Products
      ↓
Add To Cart
      ↓
Checkout
      ↓
Razorpay Payment
      ↓
Payment Success
      ↓
Order Created
      ↓
Order Appears in My Orders
```

---

## ⚙️ Installation Guide

### Clone Repository

```bash
git clone <repository-url>
```

### Backend Setup

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

REFRESH_SECRET=your_refresh_secret

RAZORPAY_KEY_ID=your_razorpay_key

RAZORPAY_SECRET=your_razorpay_secret
```

Run Backend

```bash
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create `.env`

```env
VITE_RAZORPAY_KEY_ID=your_razorpay_key
```

Run Frontend

```bash
npm run dev
```

---

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |
| POST | /api/auth/logout | Logout User |

### Products

| Method | Endpoint | Description |
|----------|----------|-------------|
| GET | /api/products | Get All Products |
| GET | /api/products/:id | Get Single Product |
| POST | /api/products | Add Product (Admin) |
| PUT | /api/products/:id | Update Product (Admin) |
| DELETE | /api/products/:id | Delete Product (Admin) |

### Orders

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | /api/orders | Create Order |
| GET | /api/orders/myorders | User Orders |
| GET | /api/orders/admin | All Orders (Admin) |
| PUT | /api/orders/admin/:id | Update Status |

### Payments

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | /api/payment/create-order | Create Razorpay Order |

---

## 🧪 Testing

### User Testing
- Register User
- Login User
- Browse Products
- Add Products to Cart
- Complete Razorpay Payment
- View Order History

### Admin Testing
- Login as Admin
- Add Product
- Edit Product
- Delete Product
- View Orders
- Update Order Status

---

## ✅ Expected Deliverables Achieved

- Product Listing & Cart UI
- Product APIs
- Order APIs
- Payment Gateway Integration
- Order History
- Admin Panel
- MongoDB Database Integration
- JWT Authentication
- Responsive Web Application

---

## 🚀 Future Enhancements

- Product Categories
- Product Reviews
- Wishlist
- Coupon System
- Inventory Analytics
- Sales Dashboard
- Email Notifications
- User Profile Management

---

## 👨‍💻 Author

**Kutbuddin Shaikh**

Bachelor of Computer Applications (BCA)

Full Stack Development Project – E-Commerce Application

---

## 🎯 Conclusion

This project successfully demonstrates a complete Full Stack E-Commerce Application using the MERN Stack with secure authentication, payment gateway integration, order management, and an admin dashboard, fulfilling all assignment requirements.