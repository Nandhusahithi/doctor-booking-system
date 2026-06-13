# 🏥 Medical Connect — Doctor Booking System

A full-stack **MERN** (MongoDB, Express, React, Node.js) healthcare appointment booking platform that connects patients with certified doctors.

---

## ✨ Features

### 👤 Patient
- Register & Login securely (JWT auth)
- Browse available doctors by specialization
- Book appointments with date, time & notes
- View appointment status (Pending / Approved / Rejected / Completed)
- Apply to become a doctor
- Real-time notifications

### 🩺 Doctor
- Dedicated doctor dashboard
- View all incoming appointment requests
- Approve, Reject, or Mark appointments as Completed

### 👑 Admin
- Admin dashboard with user & doctor management
- View all registered users and doctors
- Approve or Reject doctor applications
- Live stats: Total Users, Total Doctors, Pending Approvals

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Ant Design, React Router v7, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB (Atlas or in-memory fallback) |
| Auth | JWT (JSON Web Tokens) + bcryptjs |

---

## 📁 Project Structure

```
doctor-booking-system/
├── backend/
│   ├── config/         # MongoDB connection (with in-memory fallback)
│   ├── controllers/    # userCtrl, doctorCtrl, adminCtrl
│   ├── middlewares/    # JWT auth middleware
│   ├── models/         # User, Doctor, Appointment schemas
│   ├── routes/         # userRoutes, doctorRoutes, adminRoutes
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── pages/      # Login, Register, HomePage, Dashboards, etc.
│       ├── App.js
│       └── index.css
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- npm

> **No MongoDB installation required!** The app automatically falls back to an in-memory MongoDB instance for local development.

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/Nandhusahithi/doctor-booking-system.git
cd doctor-booking-system

# 2. Install backend dependencies
cd backend
npm install

# 3. Build the React frontend
cd ../frontend
npm install
npm run build

# 4. Start the server
cd ../backend
node server.js
```

Open **http://localhost:8080** in your browser.

---

## ⚙️ Environment Variables

Create a `backend/.env` file to customize settings:

```env
PORT=8080
MONGO_URI=your_mongodb_atlas_uri   # Optional – falls back to in-memory DB
JWT_SECRET=your_secret_key
```

---

## 📌 Notes

- **Data Persistence**: Without a `MONGO_URI`, the app uses an in-memory database. Data resets on every server restart. For permanent data, connect a [MongoDB Atlas](https://www.mongodb.com/atlas) database.
- **Default Port**: `8080` — both API and React frontend are served from a single port.

---

## 📸 Screenshots

> *(Add screenshots of your app here)*

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
