# Deployment Guide — MyCareerLens (`mycareerlens-main`)

This guide covers architecture, environment variables, database setup, build/start commands, GitHub preparation, and cloud deployment for **MyCareerLens** (MERN Stack: MongoDB + Express + React + Node.js).

---

## 1. Architecture Overview

- **Backend (`server/`)**: Node.js + Express + Mongoose (`server/src/index.js`), exposes `/api/*` routes and `/health`, and in `NODE_ENV=production` serves the built React app from `client/build/`
- **Frontend (`client/`)**: Create React App (`react-scripts`), calls `REACT_APP_API_URL` (default `/api` for same-origin single-container deployment)
- **Database**: MongoDB (Atlas or local MongoDB) via `MONGO_URI`

---

## 2. Environment Variables Reference

### Backend / Full-Stack (`.env.example` and `server/.env.example`)

| Variable | Required | Default | Description |
|---|---|---|---|
| `MONGO_URI` | Yes in prod | `mongodb://localhost:27017/mycareerlens` | MongoDB / Atlas connection URI |
| `PORT` | No | `5000` | HTTP port bound by Express |
| `NODE_ENV` | Yes in prod | `development` | Set `production` to serve `client/build` |
| `CORS_ORIGIN` | When split-hosted | `http://localhost:3000` (dev) / same-origin (prod) | Comma-separated allowed frontend origins |

### Frontend (`client/.env.example`, only when hosted separately on Vercel/Netlify)

| Variable | Required | Default | Description |
|---|---|---|---|
| `REACT_APP_API_URL` | Only if split-hosted | `/api` | Full backend API base URL (e.g. `https://api.example.com/api`) |

---

## 3. Build & Start Commands

- **Build Frontend:**
  ```bash
  cd client && npm install && npm run build
  ```
- **Start Backend (Production):**
  ```bash
  cd server && npm install --production && NODE_ENV=production node src/index.js
  ```
- **Docker Full-Stack Build & Run:**
  ```bash
  docker build -t mycareerlens .
  docker run -p 5000:5000 \
    -e NODE_ENV=production \
    -e MONGO_URI="mongodb+srv://user:pass@cluster.mongodb.net/mycareerlens" \
    mycareerlens
  ```

---

## 4. GitHub & Cloud Deployment

1. **GitHub:** `.gitignore` ignores `node_modules/`, `client/build/`, `.env`, `.env.*` (except `.env.example`).
   ```bash
   git init && git add . && git commit -m "Prepare MyCareerLens for production deployment"
   ```
2. **Render (`render.yaml` included — Single-Container Full-Stack):**
   - Create a Blueprint or Docker Web Service pointing to root `Dockerfile`.
   - Set `MONGO_URI` (MongoDB Atlas connection string). Healthcheck path is `/health`.
3. **Railway (`railway.json` included):**
   - Connect repo (uses root `Dockerfile`), attach a Railway MongoDB plugin or Atlas `MONGO_URI`, and deploy.
4. **Split Hosting (Vercel Frontend + Render/Railway Backend):**
   - Deploy `client/` on Vercel (`client/vercel.json` handles SPA routing) with `REACT_APP_API_URL=https://<backend-url>/api`.
   - Deploy `server/` (`server/Dockerfile`) on Render/Railway with `MONGO_URI` and `CORS_ORIGIN=https://<your-vercel-app>.vercel.app`.
5. **AWS EC2:** Use `setup-ec2.sh` to install Docker/Compose, create `.env.production` from `.env.example`, and run `docker compose up -d --build`.
