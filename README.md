# AI Study Planner

AI-powered personalized study plan generator with progress tracking and spaced repetition recommendations.

## Features

- 🤖 **AI Study Plans**: Generates personalized study schedules using Gemini
- 📅 **Smart Scheduling**: Breaks down topics across configurable duration (1-90 days)
- 🎯 **Learning Goals**: Auto-generated SMART goals for each study plan
- 📊 **Progress Tracking**: Monitor completion percentage and study sessions
- 🧠 **Spaced Repetition**: Intelligent recommendations for optimal review timing
- 📝 **Quiz Generation**: Auto-generated quizzes for each topic
- 💾 **Session Logging**: Track study time, scores, and quiz results

## Tech Stack

- **Backend**: Nest.js, TypeORM, MySQL
- **Frontend**: React 18, Vite, Tailwind CSS
- **AI**: Google Gemini API (schedule, goals, quizzes, SRS)
- **Deployment**: Docker & docker-compose

## Getting Started

### Prerequisites

- Docker & Docker Compose
- Node.js 20+ (for local development)
- MySQL 8.0+ (running via Docker)
- Google Gemini API Key

### Environment Setup

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Run with Docker

```bash
docker-compose up --build
```

Access:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- MySQL: localhost:3306

### Local Development

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

### Study Plans

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/study-plans` | Create a new study plan |
| GET | `/api/study-plans` | List all study plans |
| GET | `/api/study-plans/:id` | Get a specific plan with sessions |
| POST | `/api/study-plans/:id/log-session` | Log a completed study session |
| POST | `/api/study-plans/:id/quiz` | Generate a quiz for a topic |
| GET | `/api/study-plans/:id/spaced-repetition` | Get topics to review |
| DELETE | `/api/study-plans/:id` | Delete a study plan |

## Project Structure

```
AI Study Planner/
├── backend/
│   ├── src/
│   │   ├── gemini/           # Gemini integration service
│   │   ├── study-plans/      # Study plan CRUD & session tracking
│   │   ├── app.module.ts     # Nest.js app module
│   │   └── main.ts           # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── jest.config.js
├── frontend/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── api.ts           # Axios API client
│   │   ├── App.tsx          # Main app component
│   │   └── main.tsx         # React entry
│   ├── package.json
│   ├── vite.config.ts
│   └── vitest.config.ts
└── docker-compose.yml

```

## Database Schema

### StudyPlan
- `id`: UUID primary key
- `title`: Plan name
- `subject`: Subject/topic
- `description`: Learning context
- `durationDays`: Length of plan (1-90)
- `schedule`: JSON - daily topics & time slots
- `learningGoals`: JSON array of goals
- `progressTracking`: JSON - topic -> completion %
- `completionPercentage`: Overall progress (0-100)
- `createdAt`, `updatedAt`: Timestamps

### StudySession
- `id`: UUID primary key
- `planId`: FK to StudyPlan
- `topic`: Topic studied
- `durationMinutes`: Study time
- `completionScore`: Quiz score (0-100)
- `quizResult`: "pass" or "fail"
- `completedAt`: Timestamp

## Testing

Tests are prepared but not yet implemented. Configure test runners:

```bash
# Backend tests (Jest)
cd backend && npm run test

# Frontend tests (Vitest)
cd frontend && npm run test
```

## License

MIT
