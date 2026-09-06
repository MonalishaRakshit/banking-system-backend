# 🏦 Banking System Backend

A backend application for a digital banking system built with **Node.js, Express.js, and MongoDB**.

The project provides RESTful APIs for user authentication, account management, and banking transactions. It follows a modular backend architecture with separate controllers, routes, models, services, and middleware.

---

## 🚀 Features

- 🔐 User authentication and authorization
- 👤 User account management
- 💳 Banking account operations
- 💰 Transaction management
- 📒 Ledger service
- 🔑 JWT-based authentication
- 🔒 Password hashing using bcrypt
- 🍪 Cookie-based authentication support
- 📧 Email functionality using Nodemailer
- 🗄️ MongoDB database integration using Mongoose
- 🧩 Modular and scalable backend architecture

---

## 🛠️ Tech Stack

### Backend
- **Node.js**
- **Express.js**

### Database
- **MongoDB**
- **Mongoose**

### Authentication & Security
- **JSON Web Token (JWT)**
- **bcryptjs**
- **Cookie Parser**
- **dotenv**

### Other
- **Nodemailer**
- **Nodemon** for development

---

## 📁 Project Structure

```text
banking-system-backend/
│
├── src/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── account.controller.js
│   │   ├── auth.controller.js
│   │   └── transaction.controller.js
│   │
│   ├── middleware/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │
│   ├── routes/
│   │   ├── account.routes.js
│   │   ├── auth.routes.js
│   │   └── transaction.routes.js
│   │
│   ├── services/
│   │
│   └── app.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
