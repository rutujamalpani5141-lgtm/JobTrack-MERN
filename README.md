# JobTrack – Job Application Management System

A full-stack MERN application that helps users organize, track, and manage their job applications in one place.

## Overview

JobTrack provides a centralized dashboard where users can record job applications, monitor application statuses, search opportunities, and manage their job-search progress.

## Features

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

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
JobTrack/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git

### 1. Clone the Repository

bash
git clone https://github.com/rutujamalpani5141-lgtm/JobTrack-MERN.git
cd JobTrack-MERN


### 2. Backend Setup

bash
cd backend
npm install


Create a `.env` file inside the backend folder using `.env.example` as a template.

Configure these variables with your own values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

bash
npm run dev


### 3. Frontend Setup

Open another terminal:

bash
cd frontend
npm install
npm run dev


Open the local URL displayed by Vite, usually:

http://localhost:5173

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |

### Job Applications

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get user's applications |
| POST | `/api/jobs` | Add an application |
| PUT | `/api/jobs/:id` | Update an application |
| DELETE | `/api/jobs/:id` | Delete an application |

Job application routes require JWT authentication.

## Application Statuses

- Applied
- Interview
- Offer
- Rejected

## Job Types

- Full-time
- Part-time
- Internship
- Contract

## Security

- Passwords are hashed before storage.
- JWT authentication protects private routes.
- Users can access only their own job applications.
- Environment variables are excluded from version control.

## Testing

The following features have been manually tested:

- User registration and login
- Authentication and protected routes
- Creating job applications
- Editing and deleting applications
- Searching and filtering applications
- User-specific data isolation
- Frontend production build



## Future Enhancements

- Job application reminders
- Charts and analytics
- Resume management
- Email notifications
- Deployment with live demo

## Author

**Rutuja Malpani**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/rutujamalpani5141-lgtm