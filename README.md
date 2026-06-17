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

##   project DOcumentation
Google Drive link:
https://drive.google.com/drive/folders/1VlbGIyPMFIqLFSpQuFAWp-1ktTZpxTLh?usp=drive_link






## 📌 Notes

- **Data Persistence**: Without a `MONGO_URI`, the app uses an in-memory database. Data resets on every server restart. For permanent data, connect a [MongoDB Atlas](https://www.mongodb.com/atlas) database.
- **Default Port**: `8080` — both API and React frontend are served from a single port.

---

## 📸 Screenshots

> *(Add screenshots of your app here)*
<img width="932" height="493" alt="Screenshot 2026-06-14 121340" src="https://github.com/user-attachments/assets/e3f2a5cc-d605-4e8a-b0d1-f7fca1039435" />

---<img width="884" height="456" alt="Screenshot 2026-06-14 121414" src="https://github.com/user-attachments/assets/91ded3cb-cea7-4651-b89c-88467748b470" />
<img width="922" height="481" alt="Screenshot 2026-06-14 121446" src="https://github.com/user-attachments/assets/16d0e42d-eece-47ea-9d7c-9075d43f6d0f" />
<img width="941" height="362" alt="Screenshot 2026-06-14 121505" src="https://github.com/user-attachments/assets/30cd234d-7b3f-4434-8397-3523007ebf84" />
<img width="925" height="413" alt="Screenshot 2026-06-14 121556" src="https://github.com/user-attachments/assets/86e44704-3f29-474c-9370-644cbabee9b9" />




## 📄 License

This project is open source and available under the [MIT License](LICENSE).
