# dUpwork

dUpwork is a full-stack project outsourcing and freelance management platform that enables clients to submit service requests, communicate with companies, and manage projects efficiently. The platform includes an admin dashboard for reviewing requests, email notifications, secure authentication, and project collaboration tools.

## 🚀 Features

### Client Features
- User Registration & Login
- Google OAuth Authentication
- Secure JWT Authentication
- Submit Service Requests
- Dynamic Project Request Forms
- Track Request Status
- Project Dashboard
- Receive Email Notifications
- Manage User Profile

### Admin Features
- Admin Dashboard
- View All Service Requests
- Approve or Reject Requests
- Update Request Status
- Manage Projects
- Manage Users
- Send Notifications
- Monitor Platform Activity

### System Features
- Secure Authentication
- Role-Based Access Control
- REST API Architecture
- PostgreSQL Database
- Responsive Design
- Production-Ready Backend Structure

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React
- React Icons

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT Authentication
- Google OAuth
- Bcrypt
- Nodemailer

### Database
- PostgreSQL

---

## 📂 Project Structure

```
dUpwork/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── database/
│   └── package.json
│
└── README.md
```

---

## 🔐 Authentication

The platform supports:

- Email & Password Authentication
- Google OAuth Login
- JWT-Based Authorization
- Protected Routes
- User Session Management

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/dUpwork.git
cd dUpwork
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

---

## 🔧 Environment Variables

### Frontend (.env)

```env
VITE_BACKEND_URL_API=http://localhost:5000/api
VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
```

### Backend (.env)

```env
PORT=5000
DATABASE_URL=YOUR_POSTGRES_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
BACKEND_SERVER_URL=http://localhost:5000
```

---

## ▶️ Running The Application

### Start Backend

```bash
cd backend
npm run dev
```

### Start Frontend

```bash
cd frontend/dupwork
npm run dev
```

---

## 📧 Workflow

1. Client creates an account.
2. Client submits a service request.
3. Request appears in the Admin Dashboard.
4. Admin reviews the request.
5. Admin approves or rejects the request.
6. Client receives an email notification.
7. Client and company discuss project details.
8. Project is completed and delivered.

---

## 🌟 Future Improvements

- Real-Time Messaging
- Video Meetings
- File Sharing
- Payment Gateway Integration
- Freelancer Marketplace
- Project Milestone Tracking
- Team Collaboration Tools
- AI-Powered Project Matching

---

## 👨‍💻 Author

Developed by Ankan

Full-Stack Developer

---

## 📜 License

This project is licensed under the MIT License.