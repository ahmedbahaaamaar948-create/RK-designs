# RK Designs — React + Node.js starter

A one-page, responsive structural engineering company website built with React, Vite, Tailwind CSS, Express, MongoDB/Mongoose, Multer and Cloudinary. The frontend is separated from the API so the project can grow into an admin dashboard and a larger portfolio.

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas (optional for the static frontend)
- Cloudinary account (only needed for image uploads)

## Structure

```text
rk-designs-react/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/       # Header, footer, buttons, cards, modal
│   │   ├── data/             # Editable starter content
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── sections/         # Hero, services, sectors, approach, projects, contact
│   │   ├── services/         # Axios API client
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── server/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── services/
    │   ├── app.js
    │   └── server.js
    ├── .env.example
    └── package.json
```

## Run locally

1. Extract the ZIP and open the project folder in VS Code.
2. Install workspace dependencies:
   ```bash
   npm install
   ```
3. Copy `client/.env.example` to `client/.env` and `server/.env.example` to `server/.env`.
4. Seed starter projects into MongoDB (optional, idempotent):
   ```bash
   npm run seed
   ```
5. Start the frontend and API:
   ```bash
   npm run dev
   ```
6. Open the Vite URL printed in the terminal (usually `http://localhost:5173`).

For a local production preview (Express serving the built `client/dist` bundle):
```bash
npm run build
npm start
```

The site can render its built-in content without MongoDB. To use API-backed projects and enquiry storage, set `MONGODB_URI` in `server/.env` and run MongoDB. Without a configured database, the API still starts but database-backed requests will return an informative error.

## Environment variables

### `client/.env`
- `VITE_API_URL=http://localhost:5000/api`

### `server/.env`
- `PORT=5000`
- `CLIENT_ORIGIN=http://localhost:5173`
- `MONGODB_URI=mongodb://127.0.0.1:27017/rk-designs`
- `CLOUDINARY_CLOUD_NAME=`
- `CLOUDINARY_API_KEY=`
- `CLOUDINARY_API_SECRET=`

## API endpoints

- `GET /api/health`
- `GET /api/services`
- `GET /api/projects`
- `GET /api/projects/:slug`
- `POST /api/enquiries`
- `POST /api/uploads/image` (multipart field name: `image`; Cloudinary credentials required)

The upload endpoint is a foundation for a future protected admin workflow. **Do not expose upload/admin endpoints publicly in production without authentication, authorization, validation, rate limiting and upload limits.** An admin login is intentionally not faked or hard-coded in this starter.

## Next steps for production
- Add admin authentication (prefer secure HTTP-only cookies and server-side sessions or a vetted identity provider).
- Add role-based authorization before project CRUD and media upload.
- Add request validation, rate limiting, spam protection, logging, backups, and deployment configuration.
- Replace illustrative portfolio visuals with approved project photographs and verified project details.
- Configure email delivery for enquiries (for example through a transactional email provider).


## Email delivery for the inquiry form

The contact form posts to the Express API. The API emails submissions to `ENQUIRY_TO` using SMTP and stores them in MongoDB when the database is connected. If SMTP is not configured, the form displays an error and does not open a `mailto:` popup.

1. Copy `server/.env.example` to `server/.env` (keep the `.env` filename).
2. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, and `ENQUIRY_TO`. For Gmail SMTP, enable 2-Step Verification on the sending Google account and create an App Password; use that App Password for `SMTP_PASS`, not your normal Gmail password. If Google does not offer App Passwords for your account, use another SMTP provider.
3. Set `ENQUIRY_TO=info.rkdesigns.rkd@gmail.com`. The sender address (`SMTP_USER`) is the account that sends the email; it can be different from the destination inbox.
4. From the project root, run `npm install`, then `npm run dev`.
5. Submit a test enquiry and check the destination inbox and spam folder. Keep `server/.env` private and never commit or share it.

The site must be deployed with the Express API accessible over HTTPS for public visitors. `http://localhost:5000` only works on your own computer.

## Deployment

### Option A: Render (recommended single-service Node.js host)
1. Create a free **MongoDB Atlas** cluster, allow network access (`0.0.0.0/0` or your Render egress IPs), and copy the `mongodb+srv://...` connection string.
2. Push this project to a GitHub repository and create a new **Blueprint** or **Web Service** on [Render](https://render.com) using the included `render.yaml`.
3. Set the required environment variables in Render (`MONGODB_URI`, `CLIENT_ORIGIN` set to your Render URL, and optionally `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `CLOUDINARY_*`).
4. Run `npm run seed` once against your Atlas `MONGODB_URI` (or from Render Shell) to populate the starter projects.

### Option B: Vercel (frontend + serverless `/api`)
1. The included `vercel.json` and `api/index.mjs` build `client/dist` and route `/api/*` requests to Express.
2. Log in with `vercel login`, set `MONGODB_URI` (Atlas) and `CLIENT_ORIGIN` in Vercel project environment variables, and run `vercel --prod`.
