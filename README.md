# CampusPrep — Smart Campus Placement Preparation Platform

A MERN web application that helps college students prepare for placements: aptitude practice, timed mock tests, coding practice, interview questions, company guides and a learning roadmap, with a separate admin panel.

## Table of contents

[Overview](#overview) · [Features](#features) · [Tech stack](#tech-stack) · [Architecture](#architecture) · [How it works](#how-it-works) · [Setup](#setup) · [Run](#run) · [API reference](#api-reference) · [Testing](#testing) · [Screenshots](#screenshots) · [Troubleshooting](#troubleshooting) · [Known limitations](#known-limitations) · [AI development experience](#ai-development-experience-code0)

## Overview

Students often prepare for placements across many separate sites, which makes it hard to see how ready they are. CampusPrep brings practice, tests and progress tracking into one place. It has two roles: **STUDENT** (self-registration) and **ADMIN** (created from the command line).

## Features

**Student**
- Register, log in, edit profile and change password (JWT + bcrypt)
- Dashboard: tests attempted, average score, coding solved, interview progress, placement readiness
- Aptitude, logical reasoning and verbal practice with filters, search and explanations
- Timed mock tests: question palette, mark for review, auto-submit, server-side scoring
- Coding practice: save solutions in Java, Python, C or C++ (code is stored, **not executed**)
- Interview Q&A with favourite and completion tracking
- Company preparation guides, career roadmap and result charts

**Admin**
- Platform dashboard, student account status, aptitude questions, announcements, results

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, React Router, Bootstrap 5, Axios, Recharts, Lucide |
| Backend | Node.js, Express 5, Express Validator, Helmet, CORS, express-rate-limit |
| Database | MongoDB, Mongoose 9 |
| Auth | JSON Web Tokens, bcryptjs |
| Testing | Jest, Supertest |

## Architecture

```mermaid
flowchart LR
  UI[React SPA] -->|REST + Bearer JWT| MW[Express: Helmet, CORS, rate limit, auth, roles]
  MW --> C[Controllers]
  C --> M[Mongoose models]
  M --> DB[(MongoDB)]
```

Students never receive correct answers when loading questions or tests; scoring happens on the server.

```text
client/src/   pages/ layouts/ components/ context/ services/
server/       routes/ controllers/ models/ middleware/ validators/ seeders/ tests/
```

## How it works

**Authentication.** Passwords are hashed with bcrypt (12 rounds) before saving. Login returns a JWT (7 days by default) that the client keeps in `localStorage` and sends as `Authorization: Bearer <token>`. The `protect` middleware checks the token and account status; `authorize` checks the role.

**Mock test scoring.** The client sends only the selected options. The server compares them with the stored answers, adds up marks, saves a `TestAttempt` and updates the student's average. Repeat attempts are rejected unless the test allows them. The duration is enforced by the browser timer only.

**Placement readiness** (0 to 100):

```text
average test score x 0.4  +  min(coding problems solved x 5, 30)  +  roadmap progress x 0.3
```

It is a simple indicator, not a prediction of placement.

### Data models

| Model | Stores |
|---|---|
| `User` | Account, role, college details, status |
| `Question` | Aptitude, reasoning and verbal MCQs |
| `MockTest` / `TestAttempt` | Test definitions and submitted results |
| `CodingProblem` / `CodingSubmission` | Problems and saved solutions |
| `InterviewQuestion` | Interview Q&A |
| `Company` | Hiring stages and preparation topics |
| `LearningRoadmap` | Career goal, milestones, progress |
| `StudentProgress` | Completed topics, favourites, averages |
| `Announcement` | Admin notices |

## Setup

Requirements: Node.js 20.19+ (or 22.12+) and MongoDB (local or Atlas).

```bash
cd server && npm install && cp .env.example .env
cd ../client && npm install && cp .env.example .env
```

In `server/.env`, set `MONGO_URI` and a long random `JWT_SECRET`.

### Environment variables

| File | Variable | Example | Purpose |
|---|---|---|---|
| `server/.env` | `PORT` | `5000` | API port |
| `server/.env` | `NODE_ENV` | `development` | Enables request logs and error stacks |
| `server/.env` | `MONGO_URI` | `mongodb://127.0.0.1:27017/campusprep` | Database connection |
| `server/.env` | `JWT_SECRET` | long random string | Signs login tokens |
| `server/.env` | `JWT_EXPIRE` | `7d` | Token lifetime |
| `server/.env` | `CLIENT_URL` | `http://localhost:5173` | Allowed CORS origin |
| `client/.env` | `VITE_API_URL` | `http://localhost:5000/api` | API base URL |

Never commit `.env` files.

## Run

```bash
# Terminal 1: API on http://localhost:5000
cd server
node seeders/seedDemo.js      # optional sample content
npm run dev

# Terminal 2: web app on http://localhost:5173
cd client
npm run dev
```

Create an admin account (macOS, Linux or Git Bash):

```bash
cd server
ADMIN_NAME="Admin" ADMIN_EMAIL="admin@example.com" ADMIN_PASSWORD="choose-a-strong-one" node seeders/createAdmin.js
```

PowerShell:

```powershell
$env:ADMIN_NAME="Admin"; $env:ADMIN_EMAIL="admin@example.com"; $env:ADMIN_PASSWORD="choose-a-strong-one"
node seeders/createAdmin.js
```

## API reference

Base URL: `http://localhost:5000/api`. All routes need a token except health, register and login. Requests are limited to 200 per 15 minutes per IP.

| Area | Method and path | Access |
|---|---|---|
| Health | `GET /health` | Public |
| Auth | `POST /auth/register`, `POST /auth/login` | Public |
| Auth | `GET /auth/me`, `PUT /auth/profile`, `PUT /auth/change-password` | Signed in |
| Student | `GET /students/profile`, `PUT /students/profile`, `GET /students/dashboard`, `GET /students/progress` | Student |
| Questions | `GET /questions`, `GET /questions/:id`, `POST /questions/:id/check` | Signed in |
| Questions | `POST /questions`, `PUT /questions/:id`, `DELETE /questions/:id` | Admin |
| Mock tests | `GET /mock-tests`, `GET /mock-tests/:id`, `GET /mock-tests/results` | Signed in |
| Mock tests | `POST /mock-tests/:id/submit` | Student |
| Mock tests | `POST /mock-tests`, `PUT /mock-tests/:id` | Admin |
| Coding | `GET /coding/problems`, `GET /coding/problems/:id`, `GET /coding/submissions` | Signed in |
| Coding | `POST /coding/submissions` | Student |
| Coding | `POST /coding/problems` | Admin |
| Interviews | `GET /interviews`, `GET /interviews/:id` | Signed in |
| Interviews | `POST /interviews/:id/toggle` | Student |
| Interviews | `POST /interviews`, `PUT /interviews/:id`, `DELETE /interviews/:id` | Admin |
| Companies | `GET /companies`, `GET /companies/:id` | Signed in |
| Companies | `POST /companies`, `PUT /companies/:id`, `DELETE /companies/:id` | Admin |
| Roadmap | `GET /roadmap`, `POST /roadmap`, `PUT /roadmap/:id` | Student |
| Announcements | `GET /announcements` | Signed in |
| Announcements | `POST /announcements`, `PUT /announcements/:id`, `DELETE /announcements/:id` | Admin |
| Admin | `GET /admin/dashboard`, `GET /admin/students`, `PUT /admin/students/:id/status`, `GET /admin/reports` | Admin |

Example login:

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"choose-a-strong-one"}'
```

## Testing

```bash
cd server
npm test
# Include integration tests. This database is DROPPED, so use a disposable one.
MONGO_URI_TEST=mongodb://127.0.0.1:27017/campusprep_test npm test
```

The integration tests cover register/login, hidden answers, server-side scoring, duplicate submission and admin access control.

## Screenshots

All screenshots use sample data.


## Troubleshooting

| Problem | What to check |
|---|---|
| `MongoDB Connection Error` | MongoDB is running, or your Atlas URI and IP allow-list are correct |
| CORS error in the browser | `CLIENT_URL` matches the address the web app runs on |
| Pages show no questions or tests | Run `node seeders/seedDemo.js` |
| `401 Not authorized` | Log in again; the token may have expired or `JWT_SECRET` changed |
| `429 Too many requests` | Wait 15 minutes |
| Port already in use | Change `PORT` and update `VITE_API_URL` to match |

## Known limitations

- Admin screens for coding problems, interview questions, companies and mock tests are placeholders (the APIs exist).
- Coding status is reported by the client, so "solved" is not verified.
- Search text is used directly as a regular expression and should be escaped.

## Future work

Sandboxed code execution, the remaining admin screens and code splitting of the frontend bundle.

## AI development experience (Code0)

> **Draft:** complete each task in Code0, replace the text in brackets, delete any task not done, then remove this note.

I used the Code0 VS Code extension to investigate the codebase, plan changes and assist with implementation. I reviewed and tested its output before keeping it.

| # | Task | How I used Code0 | How I verified it |
|---|------|------------------|-------------------|
| 1 | Traced the mock test flow | Mapped the files from the React page to MongoDB | [files you opened to confirm it] |
| 2 | Escaped search input | Found the affected queries and drafted a helper | [test you ran, e.g. searching "("] |
| 3 | Secured coding status | Checked the impact and changed the controller | [request you sent and the saved status] |
| 4 | Built the mock test admin page | Planned the page and generated a first version | [what you clicked through and fixed] |

**What worked well:** [your observation]

**What I had to correct:** [a mistake or gap you found in its output]
