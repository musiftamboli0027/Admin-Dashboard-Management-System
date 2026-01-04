# AdminHub - Production-Ready Management System

AdminHub is a full-stack (MERN) administration dashboard designed for high scalability, security, and real-world data handling. It features a robust role-based access control system, server-side pagination, audit logging, and data visualization.

## 🚀 Key Features
- **Secure Authentication**: JWT-based login with role-level authorization (Admin/User).
- **Comprehensive Analytics**: Visual growth charts using Chart.js.
- **Advanced User Management**:
  - Server-side search, filtering, and pagination.
  - Soft-delete (logical deletion) and account status toggling.
  - Role escalation (User to Admin).
- **Audit Trails**: Every admin action is logged in the database for accountability.
- **Data Portability**: Export user lists directly to CSV.
- **Modern UI**: Dark-themed, glassmorphic design built with React and Tailwind concepts.

## 🛠️ Tech Stack
- **Frontend**: React (Vite), React Router, Axios, Chart.js, Lucide Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose).
- **Validation**: express-validator.
- **Security**: Helmet, Express-rate-limit, BcryptJS.

## 📦 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (Local or Atlas)

### Setup Backend
1. `cd backend`
2. `npm install`
3. Create `.env` from the template provided.
4. `npm start` (or `node server.js`)

### Setup Frontend
1. `cd frontend`
2. `npm install`
3. `npm run dev`

## 🧠 Design Decisions
- **Soft Deletion**: Users are flagged as `isDeleted` rather than removed, preserving historical data for logging.
- **Selective Field Loading**: Sensitive data (passwords) are excluded at the schema level (`select: false`).
- **Middleware-First**: Auth and role checks are centralized as middleware to keep controllers lean.

## 📖 Deployment Guide
- **Backend**: Deploy on **Render.com** (Web Service). Connect your GitHub repo, set the root directory to `backend`, and add your `.env` variables in the dashboard.
- **Frontend**: Deploy on **Vercel**. Connect GitHub, set the root directory to `frontend`, and configure the backend URL in your API service.

---
Built by [Your Name] - REC-Grade Portfolio Project 2026.
