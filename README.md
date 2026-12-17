# JobTrack – Job Application Management System

A full-stack MERN application designed to help users organize, track, and manage their job applications efficiently in one place.

## 🌐 Live Demo

- **Live Application:** https://job-track-mern-two.vercel.app/
- **Backend API:** https://jobtrack-mern-ayhx.onrender.com/
- **GitHub Repository:** https://github.com/rutujamalpani5141-lgtm/JobTrack-MERN

## 📌 Overview

JobTrack is a job application management system that provides a centralized dashboard for tracking job opportunities and application progress.

Users can securely register, log in, add job applications, update application details, search opportunities, and monitor application statuses through a responsive interface.

## ✨ Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected dashboard and API routes
- Add, view, edit, and delete job applications
- Search applications by company or position
- Filter applications by job status and job type
- Dashboard statistics
- User-specific application data
- Responsive user interface

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- CSS
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 📸 Application Screenshots

JobTrack provides a clean, responsive, and user-friendly interface for managing job applications.

### 1. 🔐 User Login

Secure login page that allows registered users to access their personal dashboard.

![Login Page](screenshots/login.png)

### 2. 📝 User Registration

New users can create an account using their name, email address, and password.

![Registration Page](screenshots/register.png)

### 3. 📊 Dashboard

A centralized dashboard displaying application statistics and job application details. Users can search, filter, edit, and delete applications.

![Dashboard](screenshots/dashboard.png)

### 4. ➕ Add Job Application

Users can add job applications by entering company name, position, location, job type, application status, application date, job link, and notes.

![Add Job](screenshots/addjob.png)

### 5. ✏️ Job Application Details

Users can view their job application details and manage their job search progress.

![Job Application Details](screenshots/displayjob.png)

## 📂 Project Structure

```text
JobTrack-MERN/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── addjob.png
│   └── displayjob.png
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/rutujamalpani5141-lgtm/JobTrack-MERN.git

cd JobTrack-MERN
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a template.

Configure the following environment variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | User login |

### Job Applications

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get user's applications |
| POST | `/api/jobs` | Add a new application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

**Note:** Job application routes require JWT authentication.

## 📋 Application Statuses

- Applied
- Interview
- Offer
- Rejected

## 💼 Job Types

- Full-time
- Part-time
- Internship
- Contract

## 🔒 Security

- Passwords are hashed before storage.
- JWT authentication protects private routes.
- Users can access only their own job applications.
- Environment variables are excluded from version control.

## 🧪 Testing

The following features have been manually tested:

- User registration and login
- Authentication and protected routes
- Creating job applications
- Editing and deleting applications
- Searching and filtering applications
- User-specific data isolation
- Frontend production build
- Live frontend and backend connectivity

## 🚀 Future Enhancements

- Job application reminders
- Advanced charts and analytics
- Resume management
- Email notifications
- Application deadline tracking

## 👩‍💻 Author

**Rutuja Malpani**

B.Tech – Computer Science and Engineering  
Graduation Year: 2027

**GitHub:** https://github.com/rutujamalpani5141-lgtm

---

⭐ If you find this project useful, consider giving it a star!