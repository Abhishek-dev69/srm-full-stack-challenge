# SRM Full Stack Engineering Challenge - Round 1

Production-style full-stack submission for the SRM Full Stack Engineering Challenge. The project includes an Express.js backend that processes directed node relationships into validated hierarchies, plus a React + Vite frontend that lets evaluators paste input, submit requests, and inspect summaries, component trees, cycles, invalid entries, duplicates, and raw JSON.

## Challenge Summary

- Backend REST API with `POST /bfhl`
- Frontend UI for comma-separated and line-separated node relationships
- Deterministic graph processing with validation, duplicate filtering, multi-parent handling, cycle detection, hierarchy generation, and summary reporting
- Deployment-ready configuration for hosted backend and frontend submissions

## Features

- Strict request body validation for `{ data: string[] }`
- Identity configuration with auto-generated `user_id` in `fullname_ddmmyyyy` format
- Trim-aware edge parsing with self-loop rejection
- Duplicate edge detection recorded once in input order
- First-parent-wins multi-parent handling with silent discard of later parent edges
- Connected component discovery and directed cycle detection
- Depth calculation for valid non-cyclic trees
- Professional frontend dashboard with payload preview, summary cards, hierarchy cards, flags, and raw JSON viewer
- Centralized backend error handling with JSON responses for malformed JSON, bad requests, unsupported methods, and unknown routes
- Test coverage for the required hidden cases and integration example

## Tech Stack

- Backend: Node.js, Express.js, CORS, dotenv, Vitest, Supertest
- Frontend: React, Vite, vanilla CSS
- Deployment targets: Render or Railway for backend, Vercel or Netlify for frontend

## Folder Structure

```text
srm-full-stack-challenge/
├── README.md
├── .gitignore
├── backend/
│   ├── .env.example
│   ├── README.md
│   ├── package.json
│   ├── server.js
│   ├── src/
│   │   ├── app.js
│   │   ├── config/identity.js
│   │   ├── controllers/bfhl.controller.js
│   │   ├── middleware/errorHandler.js
│   │   ├── middleware/notFound.js
│   │   ├── routes/bfhl.routes.js
│   │   ├── services/hierarchy.service.js
│   │   └── utils/
│   │       ├── graph.js
│   │       └── validators.js
│   └── tests/
│       ├── api.test.js
│       └── hierarchy.service.test.js
├── frontend/
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── api/bfhlApi.js
│       ├── components/
│       ├── main.jsx
│       ├── styles/index.css
│       └── utils/parseInput.js
└── docs/
    ├── API.md
    ├── DEPLOYMENT.md
    └── TEST_CASES.md
```

## API Documentation

### `POST /bfhl`

Request body:

```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

Successful response shape:

```json
{
  "user_id": "yourfullname_17091999",
  "email_id": "your.college.email@example.edu",
  "college_roll_number": "YOUR_ROLL_NUMBER",
  "hierarchies": [
    {
      "root": "A",
      "tree": {
        "A": {
          "B": {
            "D": {}
          },
          "C": {}
        }
      },
      "depth": 3
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

Validation error example:

```json
{
  "success": false,
  "error": "Invalid request body. Expected { data: string[] }."
}
```

### `GET /health`

Returns a lightweight JSON health payload.

## Request/Response Example

Input:

```json
{
  "data": [
    "A->B",
    "A->C",
    "B->D",
    "C->E",
    "E->F",
    "X->Y",
    "Y->Z",
    "Z->X",
    "P->Q",
    "Q->R",
    "G->H",
    "G->H",
    "G->I",
    "hello",
    "1->2",
    "A->"
  ]
}
```

Expected structure:

- Tree rooted at `A` with depth `4`
- Cyclic component rooted at `X`
- Tree rooted at `P`
- Tree rooted at `G`
- `invalid_entries` containing `hello`, `1->2`, and `A->`
- `duplicate_edges` containing `G->H`

## Local Setup

### 1. Clone and move into the project

```bash
cd srm-full-stack-challenge
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The API runs on `http://localhost:3000` by default.

### 3. Frontend setup

Open a second terminal:

```bash
cd srm-full-stack-challenge/frontend
npm install
cp .env.example .env
npm run dev
```

The frontend runs on `http://localhost:5173`.

## Backend Environment Variables

- `PORT`: backend server port, required by Render and Railway
- `FRONTEND_ORIGIN`: optional hosted frontend URL for tighter production CORS
- `IDENTITY_FULL_NAME`: used to build `user_id`
- `IDENTITY_DOB`: supported formats include `DD-MM-YYYY`, `DD/MM/YYYY`, `DDMMYYYY`, or `YYYY-MM-DD`
- `IDENTITY_EMAIL`: challenge response `email_id`
- `IDENTITY_ROLL_NUMBER`: challenge response `college_roll_number`

## Frontend Environment Variables

- `VITE_API_BASE_URL`: base URL for the hosted backend, for example `https://your-api.onrender.com`

## Where To Edit Identity Details

- Default editable config: [backend/src/config/identity.js](/Users/admin36/Desktop/BajajProject/srm-full-stack-challenge/backend/src/config/identity.js)
- Runtime override file: `backend/.env`

## Deployment Guide

Detailed deployment notes live in [docs/DEPLOYMENT.md](/Users/admin36/Desktop/BajajProject/srm-full-stack-challenge/docs/DEPLOYMENT.md).

Quick path:

- Deploy `backend/` to Render or Railway
- Set backend env vars including your real identity values
- Deploy `frontend/` to Vercel or Netlify
- Set `VITE_API_BASE_URL` to the deployed backend URL
- If desired, set `FRONTEND_ORIGIN` on the backend to the hosted frontend domain

## Testing Instructions

Backend tests:

```bash
cd srm-full-stack-challenge/backend
npm test
```

Frontend production build:

```bash
cd srm-full-stack-challenge/frontend
npm run build
```

Additional test coverage details are in [docs/TEST_CASES.md](/Users/admin36/Desktop/BajajProject/srm-full-stack-challenge/docs/TEST_CASES.md).

## Edge Cases Handled

- Whitespace trimming before validation and duplicate detection
- Invalid patterns such as `hello`, `AB->C`, `A-B`, `A->`, empty strings, and self-loops
- Duplicate edges recorded once and excluded from graph construction
- Multi-parent conflicts where the first accepted parent wins
- Multiple independent trees
- Pure cycles and cycle-plus-tree combinations
- Cyclic components with no natural root, using the lexicographically smallest node
- Stable summary tie-breaking for `largest_tree_root`
- Invalid JSON, missing body data, non-array data, non-string values, unsupported methods, and unknown routes

## Submission Checklist

- Replace the placeholder identity fields with your actual full name, DOB, college email, and roll number
- Deploy the backend and verify `POST /bfhl` and `GET /health`
- Deploy the frontend and confirm it points to the hosted backend
- Run backend tests and frontend build successfully
- Confirm the output matches the required response schema on multiple inputs
- Keep the repository public and include this README

Submission requires:

1. Hosted API base URL
2. Hosted frontend URL
3. Public GitHub repository URL

