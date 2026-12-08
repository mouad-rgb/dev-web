# MERN To-Do App

A full-stack to-do application built with the **MERN stack** (MongoDB, Express, React, Node.js). Users can create an account with a profile picture, log in securely, and manage their own private task list. The interface is styled with **Tailwind CSS** and **daisyUI**, and supports light, dark and many other themes.

This project was built to understand how the four MERN tools work together, and how a real application handles **authentication**, **authorization** and **file upload**.

---

## Features

- Register with name, email, password and an optional profile picture
- Log in and stay logged in with a JWT token (valid for 1 hour)
- Add, list and delete personal tasks
- Each user can only see and modify **their own** tasks
- Protected pages: unauthenticated visitors are redirected to the login page
- Profile dropdown in the navbar (picture, name, email, logout)
- Theme switcher (light/dark toggle plus a side drawer with all daisyUI themes), saved between visits
- Loading states and clear error messages

---
## Screenshots

| Login | Register |
|---|---|
| ![Login](screenshots/login.png) | ![Register](screenshots/register.png) |

| Tasks (dark) | Tasks (light) |
|---|---|
| ![Tasks](screenshots/todos.png) | ![Light theme](screenshots/todos-light.png) |

Profile menu:

![Profile menu](screenshots/profile-menu.png)

---

## Tech stack

| Layer | Tool | Role in this project |
|---|---|---|
| Database | **MongoDB Atlas** | Cloud database storing users and tasks as documents |
| Backend framework | **Express** | Receives HTTP requests and sends JSON answers |
| Runtime | **Node.js** | Runs JavaScript on the server |
| Frontend | **React** (Vite) | Builds the user interface from components |
| ODM | **Mongoose** | Defines schemas and queries MongoDB from Node |
| Security | **bcryptjs**, **jsonwebtoken** | Password hashing and token-based login |
| Upload | **Multer** | Receives and stores image files |
| HTTP client | **axios** | Sends requests from React to the API |
| Routing | **react-router-dom** | Pages without reloading the browser |
| Styling | **Tailwind CSS**, **daisyUI** | Utility classes, ready-made components and themes |

---

## How MERN works in this project

The idea of MERN is to use **one language, JavaScript, everywhere**: in the browser, on the server, and in the data format (JSON).

```
React (browser, port 5173)
   |  1. axios sends an HTTP request with JSON
   v
Express + Node (server, port 5000)
   |  2. middleware checks the request, the route runs the logic
   |  3. Mongoose sends a query
   v
MongoDB Atlas (cloud database)
   |  4. data comes back
   v
Express  ->  5. JSON response  ->  React updates its state and redraws the screen
```

React never talks to the database directly. If it did, the database credentials would be exposed in the browser. The backend sits in the middle and decides what is allowed.

### Project structure

```
mern-todo-app/
├── backend/
│   ├── server.js            # entry point: middleware, DB connection, routes
│   ├── models/
│   │   ├── User.js          # user schema (name, email, hashed password, avatar)
│   │   └── Todo.js          # task schema (title, owner reference)
│   ├── routes/
│   │   ├── auth.js          # POST /register, POST /login
│   │   └── todos.js         # GET, POST, DELETE tasks
│   ├── middleware/
│   │   ├── auth.js          # verifies the JWT on protected routes
│   │   └── upload.js        # Multer configuration for images
│   └── uploads/             # stored profile pictures (not committed)
└── frontend/
    └── src/
        ├── api/axios.js     # axios instance with automatic token header
        ├── components/      # NavBar, Footer, ProtectedRoute
        ├── pages/           # Login, Register, Todos
        └── App.jsx          # routes
```

---

## The backend in detail

### Express and middleware

`server.js` starts the app and registers middleware that every request passes through, **in order**:

- `cors()` allows the React app (another origin) to call the API.
- `express.json()` parses JSON bodies into `req.body`. Without it, `req.body` is `undefined`.
- `express.static('uploads')` serves uploaded images by URL.

Routes are grouped with `express.Router()` and mounted by prefix: `/api/auth` and `/api/todos`.

### MongoDB and Mongoose

MongoDB stores **documents** (JSON-like objects) in **collections**. Mongoose adds a **schema** so the data keeps a consistent shape:

- `User`: `name`, `email` (unique), `password` (hashed), `avatar` (file path)
- `Todo`: `title` and `user`, an `ObjectId` reference to the owner

The `user` field on each task is what links data to its owner.

### Password security with bcrypt

Passwords are **never stored in plain text**. On registration, `bcrypt.hash(password, 10)` produces a hash that includes a random **salt**, so two identical passwords give different hashes and rainbow-table attacks fail. Hashing is one-way: at login, the typed password is checked with `bcrypt.compare` against the stored hash. Login errors use the same message for a wrong email and a wrong password, so an attacker cannot tell which emails exist.

### Authentication with JWT

HTTP has no memory, so after login the server gives the client a **JSON Web Token**:

1. `POST /api/auth/login` checks the credentials and returns `jwt.sign({ id }, JWT_SECRET, { expiresIn: '1h' })`.
2. React stores the token in `localStorage`.
3. An **axios interceptor** adds `Authorization: Bearer <token>` to every request automatically.
4. The `auth` middleware reads that header, runs `jwt.verify`, and puts the decoded user in `req.user`.

A JWT has three parts: header, payload and signature. The payload is only encoded (readable by anyone), so it holds only the user id. The **signature**, created with the secret key, guarantees the token was not modified: if someone edits the payload, verification fails.

Status codes used: **401** when no token is sent, **403** when the token is invalid or expired.

Example: a request to a protected route without a token is refused with a 401.

![401 Unauthorized without a token](screenshots/protected-route.png)

### Authorization: protecting each user's data

Authentication answers "who are you?", authorization answers "what may you touch?". Every task query filters by the identity taken from the **verified token**, never from the request body:

```js
Todo.findOneAndDelete({ _id: req.params.id, user: req.user.id });
```

Even if a user guesses another task's id, the query finds nothing and the API returns 404.

### File upload with Multer

Files cannot travel as JSON, so the browser sends `multipart/form-data` (built in React with `FormData`). Multer parses it, saves the image to `uploads/` with a unique name, limits the size to 5 MB, and filters to image types. The database stores only the file **path**, and `express.static` serves the file.

---

## The frontend in detail

- **React Router** defines three pages: `/login`, `/register` and `/` (tasks).
- **ProtectedRoute** redirects to `/login` when there is no token.
- **Controlled forms**: each input is tied to state with `useState`, and `onSubmit` calls the API.
- **Data cycle**: user action, axios request, server answer, `setState`, new screen.
- **useEffect** loads the task list once when the Todos page opens.
- **Error handling**: the backend `message` is shown to the user; a 401 or 403 clears storage and returns to login.
- **Theming**: daisyUI themes are applied with a `data-theme` attribute on `<html>`, saved in `localStorage`, and all colors use theme variables (`primary`, `secondary`, `base-100`) so the whole app changes together.

---

## API reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | no | Create an account (`multipart/form-data`: name, email, password, avatar) |
| POST | `/api/auth/login` | no | Returns `{ token, user }` |
| GET | `/api/todos` | Bearer token | List the current user's tasks |
| POST | `/api/todos` | Bearer token | Create a task `{ title }` |
| DELETE | `/api/todos/:id` | Bearer token | Delete one of the user's tasks |

---

## Getting started

### Prerequisites

- Node.js and npm
- A free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (add your IP in **Network Access**)

### Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```
PORT=5000
JWT_SECRET=a_long_random_secret
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/mern_todo?retryWrites=true&w=majority
```

Create an empty `backend/uploads` folder, then run:

```bash
npm run dev
```

You should see `MongoDB connecté`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

---

## Security notes

- Secrets live in `.env`, which is **not** committed.
- Passwords are salted and hashed with bcrypt.
- Tokens expire after 1 hour.
- Task access is checked on the server using the token identity.

Known limitations (good next steps): the token is kept in `localStorage` (an httpOnly cookie is safer against XSS), input validation is minimal, the upload filter checks only the file name and declared type, and there is no refresh-token mechanism.

---

## What I learned

- How the four MERN tools split responsibilities and how a request travels through them
- How middleware chains work and why their order matters
- Why passwords are hashed, what a salt does, and how JWT signatures prevent tampering
- The difference between authentication and authorization
- How the frontend and backend connect: axios, CORS, headers, field names, and debugging with the browser Network tab
- How Mongoose models, queries and validation behave, including `unique` being a database index

---

## Possible improvements

- Edit a task and mark it as done
- Input validation (`express-validator` or `zod`)
- Refresh tokens and httpOnly cookies
- Profile page to change name or picture
- Deployment (Render or Railway for the API, Vercel or Netlify for the frontend)

---

## Author

**Mouad** — [GitHub](https://github.com/mouad-rgb)
          — [LinkedIn](www.linkedin.com/in/mouad-kouzmane)
