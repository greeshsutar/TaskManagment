# TaskFlow — Task Manager App

A full-stack Kanban-style task management application built with **React** (Vite) on the frontend and **Node.js/Express/MongoDB** on the backend.

---

## Features

- **User Authentication** — Register, Login, Logout with JWT tokens
- **Kanban Board** — 3 columns: Todo, In Progress, Done
- **Task CRUD** — Create, Read, Update, Delete tasks
- **Priority Levels** — Low, Medium, High with color-coded badges
- **Due Dates** — Set and view due dates on task cards
- **Status Management** — Click-to-move tasks between columns instantly
- **Filtering & Sorting** — Filter by status, sort by date or priority
- **Responsive Design** — Works on desktop and tablet

---

## Tech Stack

### Frontend (`client/`)
| Technology | Purpose |
|------------|---------|
| React 19 | UI framework |
| Vite 8 | Build tool & dev server |
| React Router 6 | Client-side routing |
| Axios | HTTP client for API calls |

### Backend (`server/`)
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express 4 | Web framework |
| MongoDB + Mongoose | Database & ODM |
| bcryptjs | Password hashing |
| jsonwebtoken | JWT auth tokens |
| express-validator | Input validation |

---

## Project Structure

```
taskmangemet/
├── client/                          # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx   # Auth guard wrapper
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # Auth state management
│   │   ├── layouts/
│   │   │   └── DashboardLayout.jsx   # Navbar + main layout
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx          # Login & Register pages
│   │   │   └── DashboardPage.jsx     # Kanban board
│   │   ├── services/
│   │   │   ├── api.js                # Axios instance (with token interceptor)
│   │   │   └── taskService.js        # Task API methods
│   │   ├── App.jsx                   # Router setup
│   │   ├── App.css
│   │   ├── index.css                 # Global styles (theme variables, components)
│   │   └── main.jsx                  # Entry point
│   ├── index.html
│   ├── vite.config.js                # Vite config (with API proxy)
│   └── package.json
│
├── server/                           # Express backend
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js     # Register, Login, GetMe
│   │   │   └── taskController.js     # CRUD task operations
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js     # JWT verification
│   │   │   ├── errorMiddleware.js    # Global error handler
│   │   │   └── validateMiddleware.js # Validation result handler
│   │   ├── models/
│   │   │   ├── User.js              # User schema (name, email, password)
│   │   │   └── Task.js              # Task schema (title, status, priority, etc.)
│   │   ├── routes/
│   │   │   ├── index.js             # Route aggregator
│   │   │   ├── authRoutes.js        # POST /register, /login, GET /me
│   │   │   └── taskRoutes.js        # CRUD /tasks
│   │   ├── validators/
│   │   │   ├── authValidator.js     # Registration & login validation rules
│   │   │   └── taskValidator.js     # Task create/update/list validation
│   │   ├── app.js                   # Express app setup (CORS, routes, errors)
│   │   └── server.js                # Server entry point
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **MongoDB** running locally on `localhost:27017` (or a remote URI)

### 1. Clone & Install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Environment Variables

Create `server/.env` with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 3. Start the App

**Terminal 1 — Backend:**

```bash
cd server
npm run dev
```

The API will run on `http://localhost:5000` with auto-reload via Nodemon.

**Terminal 2 — Frontend:**

```bash
cd client
npm run dev
```

The UI will run on `http://localhost:5173`. API requests from the frontend are proxied to the backend automatically via the Vite proxy configuration.

### 4. Use the App

1. Visit **http://localhost:5173**
2. Register a new account (name, email, password)
3. You'll be redirected to Login — sign in with your credentials
4. Start managing tasks on the Kanban board!

---

## API Endpoints

### Auth
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register a new user | ❌ |
| POST | `/api/auth/login` | Login & receive JWT | ❌ |
| GET | `/api/auth/me` | Get current user profile | ✅ |

### Tasks
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/tasks` | List tasks (with filters, sorting, pagination) | ✅ |
| GET | `/api/tasks/:id` | Get single task | ✅ |
| POST | `/api/tasks` | Create a new task | ✅ |
| PATCH | `/api/tasks/:id` | Update a task | ✅ |
| DELETE | `/api/tasks/:id` | Delete a task | ✅ |

**Query Parameters for `GET /api/tasks`:**
| Parameter | Type | Example | Description |
|-----------|------|---------|-------------|
| `status` | string | `todo`, `in_progress`, `done` | Filter by status |
| `page` | number | `1` | Page number |
| `limit` | number | `10` | Items per page (max 50) |
| `sort` | string | `-createdAt`, `dueDate` | Sort field (prefix `-` for desc) |

---

## License

ISC

