# CareerSphere

CareerSphere is a career platform built for international students looking for employment in the UK. It brings together job search, CV analysis, and mock interview practice in one place, with a focus on visa sponsorship requirements.

The project is a monorepo containing three services:

- `frontend` - React SPA (Vite)
- `backend` - Node.js / Express REST API
- `scraper` - Python FastAPI service for scraping job listings

Live at [careersphere.app](https://careersphere.app)

---

## Features

- Job search with filters for visa sponsorship, salary range, job type, and location
- CV upload and analysis supporting PDF and DOCX, with a downloadable PDF report
- Scoring across CV sections, contact info, readability, length, action verbs, and keywords
- Audio-based mock interviews with per-question feedback and an overall PDF report
- Four-step onboarding flow covering visa status, education, role interests, and location preferences
- Dashboard with full history of past CV analyses and mock interview sessions
- Admin panel for managing users and monitoring web scraping jobs
- Password reset via email token
- Job recommendations matched against the user's stated role interests

---

## Tech Stack

### Frontend
- React 19, React Router v7
- Vite 7 (SWC)
- TailwindCSS 4
- Recharts for dashboard charts
- jsPDF + html2canvas for client-side PDF export
- Axios

### Backend
- Node.js, Express 5
- MongoDB with Mongoose
- JWT authentication, bcryptjs for password hashing
- Multer for file uploads
- pdf-parse and mammoth for extracting text from CVs
- PDFKit for generating analysis and interview reports
- OpenAI API for CV feedback and interview evaluation
- Nodemailer for password reset emails
- Firebase for storing audio recordings

### Scraper
- Python 3, FastAPI, uvicorn
- Selenium with ChromeDriver for headless scraping
- BeautifulSoup4 for HTML parsing
- OpenAI API for structured job field extraction
- Deployed on Railway

---

## Project Structure

```
careersphere/
├── frontend/
│   ├── src/
│   │   ├── pages/          page components (public and dashboard)
│   │   ├── components/     shared components (ProtectedRoute)
│   │   └── css/            per-page stylesheets
│   ├── public/
│   ├── vite.config.js
│   └── vercel.json
│
├── backend/
│   ├── config/             db and firebase setup
│   ├── models/             Mongoose schemas
│   ├── routes/             Express route handlers
│   ├── services/           business logic
│   ├── middleware/         admin auth check
│   ├── utils/              CV scorer, PDF generator
│   ├── scripts/            admin/maintenance scripts
│   ├── index.js
│   └── vercel.json
│
└── scraper/
    ├── api.py              FastAPI app
    ├── scrape.py           Selenium scraping logic
    ├── job_extractor.py    OpenAI-based job field extraction
    ├── parse.py            general content parsing
    ├── main.py             local Streamlit UI (dev only)
    ├── requirements.txt
    └── railway.toml
```

---

## Prerequisites

- Node.js 18+
- Python 3.10+
- MongoDB instance (local or Atlas)
- OpenAI API key
- Firebase project (for audio file storage in mock interviews)

---

## Setup

### Backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/careersphere
JWT_SECRET=your_jwt_secret_here
OPENAI_API_KEY=sk-...
ADMIN_EMAIL=admin@example.com
ADMIN_PSW=your_admin_password
PORT=5000
```

Start the server:

```bash
npm run dev
```

Runs on `http://localhost:5000`.

---

### Frontend

```bash
cd frontend
npm install
```

Create a `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:5000
```

Start the dev server:

```bash
npm run dev
```

Runs on `http://localhost:5173`.

---

### Scraper

```bash
cd scraper
python -m venv venv
source venv/bin/activate    # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Copy `sample.env` to `.env`:

```env
OPENAI_API_KEY=sk-...
SBR_WEBDRIVER=           # optional: URL to a remote ChromeDriver
```

Start the API:

```bash
uvicorn api:app --reload --port 8000
```

Runs on `http://localhost:8000`.

To use the local Streamlit UI instead:

```bash
streamlit run main.py
```

---

## API Reference

### Auth - `/api/auth`

| Method | Path | Description |
|--------|------|-------------|
| POST | `/signup` | Register a new user |
| POST | `/login` | Login and receive a JWT |
| POST | `/forgot-password` | Send a password reset email |
| PUT | `/reset-password/:token` | Reset password using the emailed token |

### Jobs - `/api/jobs`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/search` | Search jobs via SERPER API with filters |
| GET | `/recommendations` | Get job recommendations based on user profile |

### CV Analysis - `/api/cv`

| Method | Path | Description |
|--------|------|-------------|
| POST | `/analyze` | Upload a CV (PDF or DOCX) and receive a scored analysis with PDF |
| GET | `/history` | Retrieve past CV analyses for the logged-in user |

### Mock Interview - `/api/interview`

| Method | Path | Description |
|--------|------|-------------|
| POST | `/create` | Start a new interview session |
| POST | `/answer` | Submit an audio answer for a question |
| GET | `/history` | List past interview sessions |

### Web Scraper - `/api/scrape`

| Method | Path | Description |
|--------|------|-------------|
| POST | `/load` | Submit a URL to scrape (admin only) |
| GET | `/urls` | List all submitted scraping jobs and their status |

### User - `/api/user`

| Method | Path | Description |
|--------|------|-------------|
| GET | `/profile` | Get the logged-in user's profile |
| PUT | `/update` | Update profile fields |

---

## Environment Variables

| Variable | Service | Required | Description |
|----------|---------|----------|-------------|
| `MONGO_URI` | backend | yes | MongoDB connection string |
| `JWT_SECRET` | backend | yes | Secret key for signing JWTs |
| `OPENAI_API_KEY` | backend, scraper | yes | OpenAI API key |
| `ADMIN_EMAIL` | backend | yes | Email address for the seeded admin account |
| `ADMIN_PSW` | backend | yes | Password for the seeded admin account |
| `PORT` | backend | no | Server port, defaults to 5000 |
| `VITE_API_URL` | frontend | yes | Base URL of the backend API |
| `SBR_WEBDRIVER` | scraper | no | URL to a remote ChromeDriver instance |

---

## Deployment

**Frontend and Backend** are both deployed on Vercel.

- `frontend/vercel.json` rewrites all paths to `index.html` for client-side routing
- `backend/vercel.json` exports the Express app as a serverless function
- MongoDB Atlas should have IP access set to `0.0.0.0/0` to allow Vercel's dynamic egress IPs
- The backend handles DB connections per-request using a cached Mongoose connection to avoid cold-start overhead

**Scraper** is deployed on Railway using `railway.toml` and the `Procfile`.

---

## Running the Full Stack Locally

You need three terminals:

```bash
# Terminal 1 - backend
cd backend && npm run dev

# Terminal 2 - frontend
cd frontend && npm run dev

# Terminal 3 - scraper (optional, only needed for job scraping)
cd scraper && uvicorn api:app --reload --port 8000
```

---

## License

MIT
