## 1. Product Overview
Interview Mirror is a frontend-only AI interview practice web application that turns a pasted job description into tailored interview questions, lets users answer verbally, and returns structured feedback they can review later.
- It helps students, freshers, and early-career developers practice more realistically by combining job-specific prompts, live speech transcription, and AI evaluation in one simple flow.
- Its value is a polished, explainable interview-demo product that showcases practical frontend engineering, browser APIs, and AI integration without unnecessary backend complexity.

## 2. Core Features

### 2.1 Feature Module
1. **Home page**: brand introduction, feature highlights, primary call-to-action, responsive navigation
2. **Practice page**: job description input, AI question generation, question selection, speech recording, live transcript, AI feedback, flow reset controls
3. **History page**: saved practice sessions list, empty state, session navigation
4. **Session details page**: full review of a saved answer, score breakdown, filler words, suggestions

### 2.2 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home | Hero section | Displays product name, tagline, supporting copy, and a prominent Start Practice button |
| Home | Feature highlights | Explains Personalized Questions, Voice Practice, and AI Feedback with Lucide React icons |
| Home | Navigation | Provides links to Home, Practice, and History with responsive mobile behavior |
| Practice | Job description input | Validates textarea input, handles empty-state errors, and starts question generation |
| Practice | Question generation | Sends job description to Groq, requests structured JSON, extracts job title, skills, and 4-5 questions |
| Practice | Question list | Renders reusable question cards with question number and Practice action |
| Practice | Speaking stage | Shows selected question, start/stop microphone controls, listening state, and speech recognition errors |
| Practice | Transcript panel | Displays live transcript updates from the Web Speech API and empty placeholder content |
| Practice | Feedback generation | Sends question and transcript to Groq, receives structured scoring and feedback JSON |
| Practice | Feedback dashboard | Shows overall score, structure feedback, filler words, clarity feedback, and suggestions |
| Practice | Session controls | Allows user to practice another generated question or start a fully new practice flow |
| History | Session list | Reads all completed sessions from localStorage and renders reusable history cards |
| History | Empty state | Guides the user to start practicing when no sessions exist |
| Session Details | Session review | Displays saved job title, date, question, answer, score, feedback sections, and suggestions |

## 3. Core Process
The primary flow starts when the user pastes a job description on the Practice page. The app asks Groq to return a structured job summary and personalized interview questions. The user selects one question, answers it aloud using the browser microphone, and reviews the live transcript while speaking. After recording stops, the app sends the selected question and transcript back to Groq for structured evaluation, then stores the finished practice session in localStorage so it appears on the History page and remains available after refresh.

```mermaid
flowchart TD
    A["User opens Practice page"] --> B["User pastes job description"]
    B --> C["App validates input"]
    C --> D["Groq generates job title, skills, and questions"]
    D --> E["User selects a question"]
    E --> F["Web Speech API records spoken answer"]
    F --> G["Live transcript updates in UI"]
    G --> H["User stops recording"]
    H --> I["Groq evaluates answer and returns structured feedback"]
    I --> J["App saves completed session to localStorage"]
    J --> K["User reviews feedback and history"]
```

## 4. User Interface Design
### 4.1 Design Style
- Primary color: deep indigo-blue accent on a near-black background
- Secondary colors: slate, muted zinc, soft white, and subtle success/error tones
- Button style: rounded, high-contrast, slightly elevated with clear hover and focus states
- Font and sizes: modern sans-serif with strong display sizing for hero sections and compact readable body text for cards
- Layout style: desktop-first, card-based SaaS dashboard aesthetic with generous spacing, subtle borders, and restrained motion
- Icon style suggestions: Lucide React line icons for feature callouts, recording controls, status messaging, and score sections

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home | Hero section | Large brand title, concise supporting text, strong CTA, balanced two-column layout on desktop |
| Home | Feature highlights | Three polished feature cards with icons, brief copy, consistent spacing, and subtle borders |
| Home | Navigation | Sticky or anchored top bar, dark theme styling, mobile menu toggle, visible active links |
| Practice | Stage layout | Sequential sections with clear headers so users always know where they are in the flow |
| Practice | Job description card | Large textarea, helper copy, validation message, primary action button, loading feedback |
| Practice | Question cards | Number badge, question text, skill context if useful, and a focused Practice button |
| Practice | Recorder card | Large microphone button, animated listening state, microphone status text, browser support messaging |
| Practice | Transcript box | Large readable panel with placeholder text, live content updates, and scroll-safe spacing |
| Practice | Feedback dashboard | Score hero card, two-column detail cards on larger screens, clean list styling for suggestions |
| History | Session cards | Job title, formatted date, question preview, score chip, and View Details action |
| Session Details | Review layout | Sectioned content blocks for answer, scores, filler words, and improvement suggestions |

### 4.3 Responsiveness
- Desktop-first layout with smooth collapse into stacked mobile sections
- Navigation adapts to smaller screens with a compact menu button and tappable links
- Buttons become full-width where appropriate on mobile, especially recording and submit actions
- Cards stack vertically on tablet and mobile while preserving readable spacing and hierarchy
- Focus styles, labels, and tap targets remain accessible across mouse, keyboard, and touch input
