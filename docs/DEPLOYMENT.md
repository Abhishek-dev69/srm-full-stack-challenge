# Deployment Guide

## Backend on Render

1. Create a new Web Service from the `backend` directory.
2. Build command: `npm install`
3. Start command: `npm start`
4. Add environment variables:
   `PORT`
   `FRONTEND_ORIGIN`
   `IDENTITY_FULL_NAME`
   `IDENTITY_DOB`
   `IDENTITY_EMAIL`
   `IDENTITY_ROLL_NUMBER`
5. Confirm `https://your-service.onrender.com/health` returns JSON.

## Backend on Railway

1. Create a new project and point it to the `backend` directory.
2. Railway will detect Node automatically.
3. Set the same environment variables used for Render.
4. Verify both `/health` and `/bfhl`.

## Frontend on Vercel

1. Import the repository and set the project root to `frontend`.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add `VITE_API_BASE_URL=https://your-backend-url`
5. Deploy and test form submission against the hosted API.

## Frontend on Netlify

1. Create a new site from Git.
2. Base directory: `frontend`
3. Build command: `npm run build`
4. Publish directory: `frontend/dist`
5. Add `VITE_API_BASE_URL=https://your-backend-url`

## CORS Notes

- Development is ready for `http://localhost:5173` and `http://127.0.0.1:5173`
- Production can be tightened with `FRONTEND_ORIGIN`
- If you need absolute simplicity for the challenge, you can leave CORS permissive and document the tradeoff

