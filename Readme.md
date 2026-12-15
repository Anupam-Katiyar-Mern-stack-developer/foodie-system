# 🍔 Foodie – Full Stack Food Delivery Platform

A full-stack food delivery application built using modern JavaScript technologies, designed to provide a seamless food ordering experience with real-time location tracking.

**Live Demo:** https://foodie-system.vercel.app/

## ✨ Key Features

- Real-time location tracking.
- GraphQL integration for food-related API operations.
- Redis caching with a 60-second TTL.
- Efficient state management using Redux Toolkit and Redux Thunk.
- PostgreSQL database integration.
- Backend development using Node.js and Express.js.
- Responsive user interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Redux Toolkit | State Management |
| Redux Thunk | Async Operations |
| Node.js | Backend Runtime |
| Express.js | Backend Framework |
| GraphQL | API Operations |
| PostgreSQL | Database |
| Redis | Caching |
| Neon | PostgreSQL Hosting |
| Vercel | Frontend Deployment |
| Render | Backend Deployment |

## ⚡ Performance Optimization

Implemented Redis caching with a **60-second TTL** to reduce repeated data fetching for eligible operations and improve application efficiency.

## 🏗️ Architecture

```text
React.js + Redux Toolkit
          |
          v
    Node.js + Express
          |
          v
       GraphQL
          |
     +----+----+
     |         |
     v         v
 PostgreSQL   Redis
   (Neon)   (60-sec TTL)
```

## 🚀 Live Application

https://foodie-system.vercel.app/

## 👨‍💻 Developer

**Anupam Katiyar**

[GitHub Profile](https://github.com/Anupam-Katiyar-Mern-stack-developer)

---

*Built to demonstrate full-stack development, API integration, database management, caching, and real-time application features.*
