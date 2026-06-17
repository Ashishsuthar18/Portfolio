# Honey — Engineering Portfolio (Full Stack)

A production-ready personal portfolio for an engineering student, with a public
site and a secured admin dashboard for managing every section's content.

**Stack:** React (Vite) + Tailwind CSS + Framer Motion · Node.js + Express ·
MongoDB + Mongoose · JWT (httpOnly cookies) · Cloudinary (image/PDF uploads)

```
honey-portfolio/
├── backend/     Express API, MongoDB models, auth, Cloudinary uploads
├── frontend/    React app (public site + admin dashboard)
└── docs/        Extra deployment notes
```

## 1. Prerequisites

- Node.js 18+ and npm
- A MongoDB database — either local (`mongod`) or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- A free [Cloudinary](https://cloudinary.com) account (for image/resume uploads)

## 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and fill in:

- `MONGO_URI` — your MongoDB connection string
- `JWT_SECRET` — a long random string (`openssl rand -hex 64`)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` — from your Cloudinary dashboard
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — credentials for the one admin account the seed script will create
- `CLIENT_URL` — the frontend's URL (`http://localhost:5173` for local dev)

Create the admin account and sample content:

```bash
npm run seed
```

Start the API:

```bash
npm run dev        # http://localhost:5000, auto-restarts on changes
# or
npm start          # production mode
```

Visit `http://localhost:5000/api/health` — you should see a JSON success response.

## 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env
```

`VITE_API_URL` should point at the backend, e.g. `http://localhost:5000/api`.

```bash
npm run dev         # http://localhost:5173
```

Open the site, then go to `http://localhost:5173/admin/login` and sign in with
the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in the backend `.env`. From the
dashboard you can edit every section: About, Qualifications, Skills,
Certificates, Projects, Resume, Contact Info, and view incoming Messages.

## 4. How content flows

Every public section (Hero, About, Qualifications, Skills, Certificates,
Projects, Resume, Contact) fetches its content from the API on load — nothing
is hardcoded. Editing a section in `/admin` updates MongoDB immediately, and
the public site reflects it on next load (no rebuild needed). Images, the
profile photo, certificate previews, and the resume PDF are uploaded straight
to Cloudinary; only the resulting URLs are stored in MongoDB.

## 5. Security notes

- Passwords are hashed with bcrypt (12 rounds); the raw password is never stored.
- The JWT is stored in an **httpOnly** cookie (not localStorage), which protects
  it from being read by malicious injected scripts (XSS).
- The login route is rate-limited (10 attempts / 15 min per IP) and the admin
  account locks for 15 minutes after 5 consecutive failed attempts.
- `helmet`, `express-mongo-sanitize`, and `xss-clean` are applied globally to
  guard against common injection and header-based attacks.
- CORS is restricted to the origin(s) listed in `CLIENT_URL`.

## 6. Deployment

This is a decoupled app: deploy the backend and frontend as two separate
services. A common free-tier combination:

### Backend → Render (or Railway / Fly.io)

1. Push this repo to GitHub.
2. On Render, create a **Web Service** pointing at the `backend/` folder
   (Root Directory: `backend`).
3. Build command: `npm install`. Start command: `npm start`.
4. Add all the variables from `backend/.env.example` as environment variables
   in Render's dashboard — use your real MongoDB Atlas URI and Cloudinary keys.
5. Set `CLIENT_URL` to your deployed frontend URL once you have it (step below),
   and set `NODE_ENV=production`.
6. After the first deploy, run the seed script once via Render's shell tab:
   `npm run seed`.

### Database → MongoDB Atlas

1. Create a free M0 cluster at mongodb.com/atlas.
2. Add a database user and allow network access from anywhere (`0.0.0.0/0`)
   or Render's specific IPs.
3. Copy the connection string into `MONGO_URI`.

### Frontend → Vercel (or Netlify)

1. Import the repo into Vercel, set Root Directory to `frontend`.
2. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
3. Add environment variable `VITE_API_URL` = your Render backend URL + `/api`
   (e.g. `https://honey-api.onrender.com/api`).
4. Deploy. Then go back to Render and update the backend's `CLIENT_URL` to your
   new Vercel URL (e.g. `https://honey-portfolio.vercel.app`), and redeploy
   the backend so CORS and cookies work correctly cross-origin.

### Why cookies need `sameSite: none` in production

Since the frontend and backend live on different domains in this setup, the
JWT cookie is set with `sameSite: "none"` and `secure: true` in production
(see `backend/utils/generateToken.js`). Both services must be served over
HTTPS for this to work, which Render and Vercel provide by default.

## 7. Customization checklist

- Replace the placeholder content seeded by `npm run seed` with the real bio,
  qualifications, skills, certificates, and projects via the admin dashboard.
- Swap `frontend/public/favicon.svg` and add a real `og-image.png` (1200×630)
  to `frontend/public/` for social link previews, and update the `og:image`
  path in `frontend/index.html` if you rename it.
- Update the canonical URLs in `frontend/index.html`,
  `frontend/public/robots.txt`, and `frontend/public/sitemap.xml` to your real
  production domain.
- Change the seeded admin password immediately after first login (Settings →
  Change Password is available via `PUT /api/auth/change-password`; wire up a
  small form for it in `ManageContact.jsx` or a new settings page if you'd
  like a UI for it).

## 8. API reference (quick overview)

| Resource | Public | Admin (JWT required) |
|---|---|---|
| `/api/about` | `GET` | `PUT` (multipart, `profileImage` field) |
| `/api/qualifications` | `GET`, `GET /:id` | `POST`, `PUT /:id`, `DELETE /:id` |
| `/api/skills` | `GET` | `POST`, `PUT /:id`, `DELETE /:id` |
| `/api/certificates` | `GET`, `GET /:id` | `POST`, `PUT /:id`, `DELETE /:id` (multipart: `image`, `certificateFile`) |
| `/api/projects` | `GET ?category=&search=`, `GET /:id` | `POST`, `PUT /:id`, `DELETE /:id` (multipart: `image`) |
| `/api/resume` | `GET` | `POST` (multipart: `resume`), `DELETE` |
| `/api/contact/info` | `GET` | `PUT` |
| `/api/contact/message` | `POST` | — |
| `/api/contact/messages` | — | `GET`, `PATCH /:id`, `DELETE /:id` |
| `/api/contact/dashboard-stats` | — | `GET` |
| `/api/auth/login` | `POST` | — |
| `/api/auth/logout`, `/me`, `/change-password` | — | yes |

All admin-only routes read the JWT from the `honey_admin_token` httpOnly
cookie set at login, and also accept `Authorization: Bearer <token>` for
testing with Postman/Insomnia (the login response includes the raw token).
