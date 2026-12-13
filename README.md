# CampusPrep — Smart Campus Placement Preparation Platform

## 1. Project Name
**CampusPrep** — Smart Campus Placement Preparation Platform

## 2. Project Description
CampusPrep is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application designed to help college students prepare for campus placement examinations, coding rounds, technical interviews, and HR rounds in one centralized platform.

## 3. Problem Statement
College students often rely on fragmented resources for aptitude practice, coding problems, mock tests, and company-specific interview preparation, making it difficult to track overall placement readiness.

## 4. Objectives
- Centralize aptitude, logical reasoning, verbal ability, coding practice, and interview preparation.
- Provide a timed online mock test engine with backend-verified evaluation.
- Track real-time student progress, analytics, and personalized career roadmaps.
- Enforce role-based access control (RBAC) for `STUDENT` and `ADMIN` roles.

## 5. Main Features
- **Authentication & RBAC**: JWT authentication, `bcryptjs` password hashing, student registration, profile management, and secure CLI admin creation.
- **Student Dashboard**: Live statistics fetched from MongoDB (tests attempted, average score, coding solved, interview prep, placement readiness).
- **Aptitude, Reasoning & Verbal Practice**: Topic/difficulty filters, search, 4-option MCQs, and instant backend-verified explanations.
- **Online Mock Test Engine**: Instructions page, countdown timer, question palette, mark-for-review, auto-submit on timeout, and backend score calculation.
- **Coding Practice**: Safe code submission interface (`Java`, `Python`, `C`, `C++`) with stored submissions (no arbitrary server-side code execution).
- **Technical & HR Interviews**: Searchable Q&A with favorite and completion tracking.
- **Company Preparation**: Company-specific hiring stages and preparation guides.
- **Learning Roadmap & Analytics**: Career goal roadmaps and Recharts visualizations.
- **Admin Dashboard**: Manage students, questions, announcements, and view reports.

## 6. Technology Stack
- **Frontend**: React.js, Vite, Bootstrap 5, React Router DOM, Axios, Recharts, Lucide React
- **Backend**: Node.js, Express.js, JWT, bcryptjs, Express Validator, Helmet, CORS, Express Rate Limit
- **Database**: MongoDB, Mongoose
- **Testing**: Jest, Supertest, Postman

## 7. Architecture Diagram
```text
[React + Vite Client]  <-- Axios (JWT Bearer) -->  [Express.js REST API]  <-- Mongoose -->  [MongoDB]
   (Bootstrap 5,                                     (Auth, RBAC, Validation,                 (11 Collections)
    Recharts, Router)                                 Rate Limiting, Controllers)
```

## 8. Folder Structure
```text
CampusPrep/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   │   ├── admin/
│   │   │   └── student/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seeders/
│   ├── tests/
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   └── server.js
├── screenshots/
├── .gitignore
└── README.md
```

## 9. Database Design
11 Mongoose models in `server/models/`:
1. `User`
2. `Question`
3. `MockTest`
4. `TestAttempt`
5. `CodingProblem`
6. `CodingSubmission`
7. `InterviewQuestion`
8. `Company`
9. `LearningRoadmap`
10. `Announcement`
11. `StudentProgress`

## 10. API Endpoints
- **Auth**: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/profile`, `PUT /api/auth/change-password`
- **Students**: `GET /api/students/profile`, `PUT /api/students/profile`, `GET /api/students/dashboard`, `GET /api/students/progress`
- **Questions**: `GET /api/questions`, `GET /api/questions/:id`, `POST /api/questions/:id/check`, `POST /api/questions`, `PUT /api/questions/:id`, `DELETE /api/questions/:id`
- **Mock Tests**: `GET /api/mock-tests`, `GET /api/mock-tests/:id`, `POST /api/mock-tests`, `PUT /api/mock-tests/:id`, `POST /api/mock-tests/:id/submit`, `GET /api/mock-tests/results`
- **Coding**: `GET /api/coding/problems`, `GET /api/coding/problems/:id`, `POST /api/coding/problems`, `POST /api/coding/submissions`, `GET /api/coding/submissions`
- **Interviews**: `GET /api/interviews`, `GET /api/interviews/:id`, `POST /api/interviews/:id/toggle`, `POST /api/interviews`, `PUT /api/interviews/:id`, `DELETE /api/interviews/:id`
- **Companies**: `GET /api/companies`, `GET /api/companies/:id`, `POST /api/companies`, `PUT /api/companies/:id`, `DELETE /api/companies/:id`
- **Roadmap**: `GET /api/roadmap`, `POST /api/roadmap`, `PUT /api/roadmap/:id`
- **Announcements**: `GET /api/announcements`, `POST /api/announcements`, `PUT /api/announcements/:id`, `DELETE /api/announcements/:id`
- **Admin**: `GET /api/admin/dashboard`, `GET /api/admin/students`, `PUT /api/admin/students/:id/status`, `GET /api/admin/reports`

## 11. MongoDB Setup
Install MongoDB Community Server locally or create a free cluster on MongoDB Atlas. Set the connection string in `server/.env`.

## 12. Environment Configuration
Copy `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`, then fill in your `MONGO_URI` and `JWT_SECRET`.

## 13. Installation Steps
```bash
cd CampusPrep/server && npm install
cd ../client && npm install
```

## 14. Frontend Execution
```bash
cd CampusPrep/client
npm run dev
```

## 15. Backend Execution
```bash
cd CampusPrep/server
npm run dev
```
To create an Admin account securely:
```bash
ADMIN_NAME="Admin" ADMIN_EMAIL="admin@campusprep.com" ADMIN_PASSWORD="StrongPassword123" node seeders/createAdmin.js
```

## 16. Testing Instructions
```bash
cd CampusPrep/server
npm test
```

## 17. Screenshots
Add application screenshots to `CampusPrep/screenshots/`.

## 18. Known Limitations
- Coding Practice stores student solutions safely in MongoDB without executing untrusted code on the Express server.
- Local MongoDB must be running (or a MongoDB Atlas URI configured) for database persistence.

## 19. Future Enhancements
- Isolated Docker/sandboxed code execution engine for Coding Practice.
- AI-powered mock interview simulator.

---

## AI DEVELOPMENT EXPERIENCE – CODE0
*(Document your 3–5 real activities performed using the Code0 VS Code extension here as you test and refine the project.)*
