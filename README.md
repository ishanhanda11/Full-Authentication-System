# Full Authentication System

A full-stack authentication system built with React on the frontend and Node.js/Express on the backend. Handles everything from registration and login to email verification and password reset — all OTP-based, no magic links.

---

## What's Inside

- Register / Login / Logout
- JWT authentication via HTTP-only cookies
- Email verification with OTP (expires in 1 hour)
- Password reset via OTP sent to your inbox
- Protected routes using auth middleware
- Welcome email on signup + confirmation email after password reset
- Input validation on both frontend and backend

---

## Tech Stack

**Frontend**
- React 19 + Vite
- React Router v7
- Tailwind CSS v4
- Axios
- React Toastify

**Backend**
- Node.js + Express 5
- Prisma ORM (PostgreSQL)
- JSON Web Tokens (`jsonwebtoken`)
- bcrypt for password hashing
- Nodemailer + Brevo (SMTP) for emails

---

## Project Structure

```
Full-Authentication-System/
├── client/                  # React frontend
│   └── src/
│       ├── pages/           # Login, Home, EmailVerify, ResetPassword
│       ├── components/      # Navbar, Header
│       ├── context/         # Auth context + AppContextProvider
│       └── services/        # Axios instance
│
└── server/                  # Express backend
    ├── prisma/              # Schema + migrations
    └── src/
        ├── controllers/     # auth.controller.js, user.controller.js
        ├── routes/          # auth.routes.js, user.routes.js
        ├── middleware/      # JWT auth middleware
        ├── config/          # Nodemailer setup
        └── db/              # Prisma client
```

---

## Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL database
- A Brevo account (or any SMTP provider — just update `nodemailer.js`)

---

### 1. Clone the repo

```bash
git clone https://github.com/ishanhanda11/Full-Authentication-System.git
cd Full-Authentication-System
```

---

### 2. Set up the server

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
PORT=3000
DATABASE_URL="postgresql://user:password@localhost:5432/yourdb"
JWT_SECRET=your_jwt_secret_here
SENDER_EMAIL=your@email.com
SMTP_USER=your_brevo_smtp_user
SMTP_PASSWORD=your_brevo_smtp_password
NODE_ENV=development
```

Run Prisma migrations to set up the database:

```bash
npx prisma migrate dev --name init
```

Start the dev server:

```bash
npm run dev
```

Server runs on `http://localhost:3000`

---

### 3. Set up the client

```bash
cd ../client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

> The Vite dev server proxies API requests to the backend, and CORS is already configured for local development.

---

## API Endpoints

All routes are prefixed with `/api`.

### Auth — `/api/auth`

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/register` | No | Create a new account |
| POST | `/login` | No | Login with email + password |
| GET | `/logout` | No | Clear auth cookie |
| POST | `/send-verify-otp` | Yes | Send email verification OTP |
| POST | `/verify-email` | Yes | Verify email with OTP |
| POST | `/is-authenticated` | Yes | Check if current user is authenticated |
| POST | `/reset-password-otp` | No | Send password reset OTP |
| POST | `/reset-password-verify` | No | Reset password using OTP |

### User — `/api/user`

Protected user data endpoints (require valid JWT cookie).

---

## Database Schema

```prisma
model User {
  id                Int       @id @default(autoincrement())
  name              String
  email             String    @unique
  password          String
  isVerified        Boolean   @default(false)
  verifyOtp         String?
  verifyOtpExpireAt DateTime?
  resetOtp          String?
  resetOtpExpireAt  DateTime?
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt
}
```

---

## How Authentication Works

1. On register/login, the server signs a JWT and sets it as an `httpOnly` cookie
2. The cookie is sent automatically with every subsequent request
3. Protected routes pass through `authMiddleware`, which verifies the token and attaches the user to `req.user`
4. On logout, the cookie is cleared server-side

OTPs are 5-digit codes, stored hashed in the database, and expire after 1 hour.

---

## Environment Notes

- Set `NODE_ENV=production` in prod — this switches cookies to `secure: true` and `sameSite: 'none'` for cross-origin setups
- Make sure your SMTP credentials are correct or email sending will silently fail
- The frontend URL in `app.js` CORS config is hardcoded to `http://localhost:5173` — update this before deploying

---

## License

ISC
