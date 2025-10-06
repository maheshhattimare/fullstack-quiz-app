## Online Quiz Application

### Overview

- Full‑stack quiz app: users take a quiz and see their score.
- Backend: Node.js, Express, MongoDB (Mongoose).
- Frontend: React (Vite), Tailwind.

### 🚀 Visit the Website

🔗 [Quiz App](https://fullstack-quiz-app-frontend.vercel.app/)

> ⚠️ **Note:**  
> The backend for this project is hosted on **Render** using a free tier. Free instances on Render go into sleep mode after a period of inactivity.  
> As a result, the app may take **15–30 seconds** to load when accessed after being idle.  
> Please be patient — the server will start up shortly and the app will load as expected.

### Prerequisites

- Node.js 18+
- MongoDB connection string (Atlas or local)

## 🛠 Backend Setup

### 1) Clone

```bash
git clone https://github.com/maheshhattimare/fullstack-quiz-app.git
cd fullstack-quiz-app
```

### 2) Install backend dependencies

```bash
cd backend
npm install
```

### Environment

Create `backend/.env` with:

```
MONGO_URL=<your_mongodb_connection_string>
PORT=3000
```

Create `frontend/.env` from the provided sample and set the API base URL:

```bash
cp frontend/.env.sample frontend/.env
```

```
VITE_API_BASE_URL=http://localhost:3000/api
```

### Run

Backend:

```bash
cd backend
npm run dev  # http://localhost:3000
```

Frontend:

```bash
cd ../frontend
npm install
npm run dev   # e.g., http://localhost:5173
```

The frontend points to `http://localhost:3000/api` (see `frontend/src/api/api.js` or `.env`).

### Tests (Backend)

```bash
cd backend
npm test
```

Includes tests for quiz scoring using an in‑memory MongoDB.

### Minimal API Reference

- List quizzes
  - GET `/api/quizzes`
- Get questions for a quiz (no answers)
  - GET `/api/quizzes/:quizId/questions`
- Submit answers and get score
  - POST `/api/quizzes/:quizId/submit`
  - Body:
    ```json
    { "answers": [{ "questionId": "<id>", "selectedOptionIndex": 0 }] }
    ```

Optional (for seeding via API):

- Create quiz: POST `/api/quizzes` { "title": "Sample", "description": "..." }
- Add question: POST `/api/questions/:quizId` { "text": "Question text", "options": ["A","B"], "correctOptionIndex": 0 }

### Notes

- Flow: Start → Navigate (Prev/Next) → Submit → Result (score + per‑question correctness). Timer auto‑submits on expiry.
