# 🍔 Foodie — Full-Stack Food Delivery Platform

A full-stack food delivery application inspired by **Swiggy and Zomato**, designed to connect customers, restaurants, delivery partners, and administrators through a seamless food ordering experience.

Foodie is built using modern web technologies with a focus on scalable backend architecture, real-time communication, secure authentication, and efficient data management.

---

## 📌 Project Overview

Foodie provides a complete food ordering workflow, from discovering restaurants and searching food items to placing orders, managing deliveries, and tracking order status.

The project combines **REST APIs and GraphQL** to handle application data, while Socket.IO enables real-time communication between different user roles.

## ✨ Features

### 👤 User
- User registration and login
- Secure JWT-based authentication
- Profile management
- Restaurant and food browsing
- Food search and filtering
- Cart management
- Order placement and order history
- Real-time order status updates

### 🏪 Restaurant
- Restaurant registration and authentication
- Restaurant profile management
- Food and category management
- Food image uploads
- Restaurant availability status
- Order management
- Order status updates

### 🚚 Delivery Partner
- Delivery partner management
- Availability status
- Order assignment
- Pickup and delivery workflow
- Real-time delivery updates

### 🛡️ Admin
- Admin authentication and authorization
- Restaurant approval and management
- User and restaurant management
- Food category management
- Application-level control

### ⚡ Additional Integrations
- GraphQL-based food search
- Socket.IO real-time communication
- Supabase Storage for image uploads
- Redis integration
- Razorpay payment integration
- Email notifications using Nodemailer
- Search pagination and filtering

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- REST API
- GraphQL
- Apollo Server
- JWT Authentication
- Socket.IO

### Database
- PostgreSQL
- Prisma ORM
- Prisma Client
- PostgreSQL `pg` driver

### Services & Tools
- Supabase Storage
- Redis
- Razorpay
- Nodemailer
- Git & GitHub

---

## 🏗️ Project Architecture

```text
foodie-system/
│
├── Backend/
│   ├── config/
│   ├── controllers/
│   ├── graphql/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── server.js
│
├── Frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── redux/
│       ├── services/
│       └── ...
│
└── Readme.md
```

The backend follows a modular structure, separating routes, controllers, services, middleware, and configuration for better maintainability.

---

## 🔄 Application Workflow

```text
Customer
   │
   ▼
Browse Restaurants & Foods
   │
   ▼
Search / Filter Foods
   │
   ▼
Add Items to Cart
   │
   ▼
Place Order
   │
   ▼
Restaurant Receives Order
   │
   ▼
Delivery Partner Assignment
   │
   ▼
Pickup & Delivery
   │
   ▼
Order Completed
```

Real-time order updates are handled through Socket.IO.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Anupam-Katiyar-Mern-stack-developer/foodie-system.git
```

```bash
cd foodie-system
```

### 2. Setup Backend

```bash
cd Backend
npm install
npm run dev
```

Configure the required backend environment variables in the `.env` file.

### 3. Setup Frontend

Open a new terminal:

```bash
cd Frontend
npm install
npm run dev
```

Configure the frontend environment variables:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SERVER_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

---

## 🌐 API Architecture

Foodie uses a combination of REST and GraphQL APIs.

| API | Purpose |
|---|---|
| REST API | Authentication, cart, orders, restaurant and admin workflows |
| GraphQL | Food queries, search and data filtering |
| Socket.IO | Real-time order and communication updates |

**GraphQL Endpoint:**

```text
/graphql
```

---

## 🔐 Environment Configuration

The application uses environment variables to manage sensitive configuration and external service credentials.

Common integrations may require configuration for:

- PostgreSQL database
- JWT authentication
- Supabase Storage
- Redis
- Razorpay
- Email service
- Frontend API and Socket.IO URLs

Never commit your actual `.env` files or secret keys to GitHub.

---

## 🎯 Project Goals

- Build a complete full-stack food delivery application
- Practice scalable backend architecture
- Implement REST APIs alongside GraphQL
- Work with PostgreSQL and Prisma
- Implement real-time communication
- Integrate external services
- Improve production deployment and application performance

---

## 🔮 Future Improvements

- Advanced restaurant discovery
- Improved delivery tracking
- Payment workflow enhancements
- Performance optimization
- Automated testing
- Production deployment improvements

---

## 👨‍💻 Developer

**Anupam Katiyar**

Full-Stack Developer | React.js | Node.js | Express.js | PostgreSQL | GraphQL

GitHub: [Anupam-Katiyar-Mern-stack-developer](https://github.com/Anupam-Katiyar-Mern-stack-developer)

---

⭐ If you find this project interesting, consider giving it a star!
