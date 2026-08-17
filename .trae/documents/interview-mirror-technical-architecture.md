## 1. Architecture Design
Interview Mirror uses a simple frontend-only architecture. React manages the user interface and route transitions, a dedicated speech hook wraps the browser's Web Speech API, utility modules isolate Groq requests and localStorage persistence, and the browser stores completed practice sessions locally. Groq is called directly from the client because this project is intentionally backend-free, with a documented production caveat about API key exposure.

```mermaid
flowchart LR
    A["React UI Pages"] --> B["Reusable Components"]
    A --> C["React Router"]
    A --> D["Practice State Management"]
    D --> E["Groq Utility"]
    D --> F["Speech Recognition Hook"]
    D --> G["Storage Utility"]
    E --> H["Groq API"]
    F --> I["Browser Web Speech API"]
    G --> J["Browser localStorage"]
```

## 2. Technology Description
- Frontend: React 18 + Vite + JavaScript
- Styling: Tailwind CSS
- Routing: React Router
- Icons: Lucide React
- Speech transcription: Browser Web Speech API
- AI integration: Groq Chat Completions API
- Persistence: Browser localStorage
- Initialization Tool: Vite

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| `/` | Landing page with product overview and entry point into practice flow |
| `/practice` | Main interview practice workflow including question generation, speaking, transcript, and feedback |
| `/history` | Saved practice sessions list loaded from localStorage |
| `/history/:id` | Detailed review page for one saved practice session |

## 4. API Definitions
This application does not include a backend. Instead, the frontend calls the Groq API directly through a small utility module and validates responses before updating the UI.

### 4.1 `generateQuestions(jobDescription)`
**Request target:** `POST https://api.groq.com/openai/v1/chat/completions`

**Request body shape**
```json
{
  "model": "llama-3.1-8b-instant",
  "messages": [
    {
      "role": "system",
      "content": "Return only valid JSON for job analysis and interview questions."
    },
    {
      "role": "user",
      "content": "Analyze the provided job description and return jobTitle, skills, and 4 to 5 interview questions."
    }
  ],
  "temperature": 0.5,
  "response_format": {
    "type": "json_object"
  }
}
```

**Expected response shape**
```json
{
  "jobTitle": "Frontend Developer",
  "skills": ["React", "JavaScript", "HTML", "CSS"],
  "questions": [
    "Tell me about your experience with React.",
    "How do you manage state in React applications?",
    "Explain a project where you used JavaScript.",
    "How do you optimize frontend performance?",
    "How would you handle a difficult UI bug?"
  ]
}
```

### 4.2 `generateFeedback(question, answer)`
**Request target:** `POST https://api.groq.com/openai/v1/chat/completions`

**Expected response shape**
```json
{
  "overallScore": 8.2,
  "structure": {
    "score": 8,
    "feedback": "The answer follows a logical structure but could introduce the main point more clearly."
  },
  "fillerWords": {
    "count": 7,
    "examples": ["like", "actually", "basically"]
  },
  "clarity": {
    "score": 8,
    "feedback": "The answer is understandable but could be more concise."
  },
  "suggestions": [
    "Start with the main point.",
    "Give one concrete project example.",
    "Avoid repeated phrases.",
    "End with the result or impact."
  ]
}
```

### 4.3 Client-side validation and failure handling
- Reject empty job descriptions before making a request
- Reject feedback submission when transcript is empty
- Catch network failures, invalid JSON, missing fields, and rate-limit style API errors
- Always clear loading states in `finally` blocks
- Show user-friendly messages instead of raw API errors

## 5. Data Model
### 5.1 Data Model Definition
```mermaid
erDiagram
    PRACTICE_SESSION {
        string id
        string date
        string jobTitle
        string skills
        string question
        string answer
        string feedback
    }
```

### 5.2 Local Storage Schema
The browser stores an array of practice sessions under a single application key such as `interview-mirror-sessions`.

```json
{
  "id": "unique-id",
  "date": "2026-08-15T10:30:00.000Z",
  "jobTitle": "Frontend Developer",
  "skills": ["React", "JavaScript"],
  "question": "Tell me about your experience with React.",
  "answer": "I have worked with React...",
  "feedback": {
    "overallScore": 8.2,
    "structure": {
      "score": 8,
      "feedback": "The answer is logically organized."
    },
    "fillerWords": {
      "count": 7,
      "examples": ["like", "actually", "basically"]
    },
    "clarity": {
      "score": 8,
      "feedback": "The answer is understandable but could be more concise."
    },
    "suggestions": [
      "Start with the main point.",
      "Give one concrete example.",
      "Reduce repeated phrases."
    ]
  }
}
```

## 6. Implementation Structure
| Path | Responsibility |
|------|----------------|
| `src/pages/Home.jsx` | Landing page and feature overview |
| `src/pages/Practice.jsx` | Main multi-stage interview practice workflow |
| `src/pages/History.jsx` | Session listing and empty state |
| `src/pages/SessionDetails.jsx` | Saved session review view |
| `src/components/*` | Focused UI building blocks such as cards, buttons, navbar, recorder, and feedback sections |
| `src/hooks/useSpeechRecognition.js` | Encapsulates browser speech recognition support, events, transcript state, and lifecycle cleanup |
| `src/utils/groq.js` | Handles Groq request creation, JSON parsing, validation, and friendly error mapping |
| `src/utils/storage.js` | Handles save, list, read, and clear operations for practice sessions in localStorage |
| `src/utils/textUtils.js` | Small formatting helpers such as date display and transcript cleanup |

## 7. Security and Production Note
- `VITE_GROQ_API_KEY` keeps the key out of source control but does not make it secret in a deployed frontend bundle
- `.env` must be ignored by Git and `.env.example` must document the required variable
- The README must explicitly state that production deployments should move Groq requests to a backend or serverless proxy
