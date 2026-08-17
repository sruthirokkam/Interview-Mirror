import { ArrowLeft, ArrowRight, Lightbulb, ListChecks, MessageCircleHeart, MessageSquarePlus, Sparkles } from "lucide-react";
import { useState } from "react";
import Button from "../components/Button";
import ErrorMessage from "../components/ErrorMessage";
import FeedbackCard from "../components/FeedbackCard";
import JobDescriptionInput from "../components/JobDescriptionInput";
import QuestionList from "../components/QuestionList";
import ScoreCard from "../components/ScoreCard";
import SpeechRecorder from "../components/SpeechRecorder";
import TranscriptBox from "../components/TranscriptBox";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import { generateFeedback, generateQuestions } from "../utils/groq";
import { saveSession } from "../utils/storage";
import { createSessionId } from "../utils/textUtils";

const STAGE = {
  JOB_DESCRIPTION: "job-description",
  QUESTIONS: "questions",
  SPEAKING: "speaking",
  FEEDBACK: "feedback",
};

function Practice() {
  const [stage, setStage] = useState(STAGE.JOB_DESCRIPTION);

  const [jobDescription, setJobDescription] = useState("");
  const [generateQuestionsLoading, setGenerateQuestionsLoading] = useState(false);
  const [generateQuestionsError, setGenerateQuestionsError] = useState("");

  const [jobTitle, setJobTitle] = useState("");
  const [skills, setSkills] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [selectedQuestion, setSelectedQuestion] = useState("");

  const speech = useSpeechRecognition();

  const [generateFeedbackLoading, setGenerateFeedbackLoading] = useState(false);
  const [generateFeedbackError, setGenerateFeedbackError] = useState("");
  const [feedback, setFeedback] = useState(null);

  const [isTranscriptEditing, setIsTranscriptEditing] = useState(false);
  const [draftTranscript, setDraftTranscript] = useState("");

  const handleGenerateQuestions = async () => {
    const trimmedDescription = jobDescription.trim();

    if (!trimmedDescription) {
      setGenerateQuestionsError("Please paste a job description before generating questions.");
      return;
    }

    setGenerateQuestionsError("");
    setGenerateQuestionsLoading(true);

    try {
      const result = await generateQuestions(trimmedDescription);
      setJobTitle(result.jobTitle);
      setSkills(result.skills);
      setQuestions(result.questions);
      setStage(STAGE.QUESTIONS);
    } catch (error) {
      setGenerateQuestionsError(error.message || "Unable to generate questions right now.");
    } finally {
      setGenerateQuestionsLoading(false);
    }
  };

  const handleSelectQuestion = (question) => {
    setSelectedQuestion(question);
    speech.resetTranscript();
    setIsTranscriptEditing(false);
    setDraftTranscript("");
    setStage(STAGE.SPEAKING);
  };

  const handleEnterTranscriptEdit = () => {
    setDraftTranscript(speech.transcript);
    setIsTranscriptEditing(true);
  };

  const handleSaveTranscriptEdit = () => {
    speech.setTranscript(draftTranscript);
    setIsTranscriptEditing(false);
  };

  const handleCancelTranscriptEdit = () => {
    setDraftTranscript("");
    setIsTranscriptEditing(false);
  };

  const handleGenerateFeedback = async () => {
    const transcriptSource = isTranscriptEditing ? draftTranscript : speech.transcript;
    if (!transcriptSource.trim()) {
      setGenerateFeedbackError("Please record an answer before requesting feedback.");
      return;
    }

    speech.stopListening();
    if (isTranscriptEditing) {
      speech.setTranscript(draftTranscript);
      setIsTranscriptEditing(false);
    }
    setGenerateFeedbackError("");
    setGenerateFeedbackLoading(true);

    try {
      const result = await generateFeedback(selectedQuestion, speech.transcript);
      setFeedback(result);

      const session = {
        id: createSessionId(),
        date: new Date().toISOString(),
        jobTitle,
        skills,
        question: selectedQuestion,
        answer: speech.transcript,
        feedback: result,
      };
      saveSession(session);

      setStage(STAGE.FEEDBACK);
    } catch (error) {
      setGenerateFeedbackError(error.message || "Unable to analyze the answer right now.");
    } finally {
      setGenerateFeedbackLoading(false);
    }
  };

  const handlePracticeAnotherQuestion = () => {
    speech.resetTranscript();
    setSelectedQuestion("");
    setFeedback(null);
    setGenerateFeedbackError("");
    setIsTranscriptEditing(false);
    setDraftTranscript("");
    setStage(STAGE.QUESTIONS);
  };

  const handleResetFlow = () => {
    speech.resetTranscript();
    setJobDescription("");
    setJobTitle("");
    setSkills([]);
    setQuestions([]);
    setSelectedQuestion("");
    setFeedback(null);
    setGenerateQuestionsError("");
    setGenerateFeedbackError("");
    setIsTranscriptEditing(false);
    setDraftTranscript("");
    setStage(STAGE.JOB_DESCRIPTION);
  };

  const handleStartListening = () => {
    setIsTranscriptEditing(false);
    setDraftTranscript("");
    speech.startListening();
  };

  const handleResetTranscript = () => {
    setIsTranscriptEditing(false);
    setDraftTranscript("");
    speech.resetTranscript();
  };

  return (
    <div className="container max-w-5xl space-y-6">
      {stage !== STAGE.JOB_DESCRIPTION ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Button icon={ArrowLeft} onClick={handleResetFlow} variant="ghost">
            Start a new practice
          </Button>
          <div className="flex flex-wrap gap-2">
            {[
              { key: STAGE.JOB_DESCRIPTION, label: "Job" },
              { key: STAGE.QUESTIONS, label: "Questions" },
              { key: STAGE.SPEAKING, label: "Speak" },
              { key: STAGE.FEEDBACK, label: "Feedback" },
            ].map((step, index, array) => (
              <div key={step.key} className="flex items-center gap-2">
                <div
                  className={[
                    "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold",
                    stage === step.key
                      ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-100"
                      : stage &&
                          array.findIndex((s) => s.key === stage) >
                            array.findIndex((s) => s.key === step.key)
                        ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                        : "border-white/10 bg-white/5 text-slate-400",
                  ].join(" ")}
                >
                  {index + 1}
                </div>
                <span
                  className={[
                    "text-xs font-medium",
                    stage === step.key ? "text-white" : "text-slate-400",
                  ].join(" ")}
                >
                  {step.label}
                </span>
                {index < array.length - 1 ? (
                  <div className="h-px w-4 bg-white/10 sm:w-6" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {stage === STAGE.JOB_DESCRIPTION ? (
        <JobDescriptionInput
          error={generateQuestionsError}
          loading={generateQuestionsLoading}
          onChange={setJobDescription}
          onSubmit={handleGenerateQuestions}
          value={jobDescription}
        />
      ) : null}

      {stage === STAGE.QUESTIONS ? (
        <QuestionList
          jobTitle={jobTitle}
          onSelectQuestion={handleSelectQuestion}
          questions={questions}
          skills={skills}
        />
      ) : null}

      {stage === STAGE.SPEAKING ? (
        <div className="space-y-6">
          <section className="panel p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-200/80">
                  Your question
                </p>
                <h2 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {selectedQuestion}
                </h2>
                <div className="flex flex-wrap gap-2 pt-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 text-xs font-medium text-indigo-100"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <Button onClick={() => setStage(STAGE.QUESTIONS)} variant="ghost">
                <span className="inline-flex items-center gap-1">
                  <MessageSquarePlus className="h-4 w-4" />
                  Pick another question
                </span>
              </Button>
            </div>
          </section>

          <SpeechRecorder
            error={speech.error}
            isListening={speech.isListening}
            isSupported={speech.isSupported}
            onReset={handleResetTranscript}
            onStart={handleStartListening}
            onStop={speech.stopListening}
          />

          <div className="grid gap-6 lg:grid-cols-[1.2fr,1fr]">
            <TranscriptBox
              transcript={speech.transcript}
              isListening={speech.isListening}
              isEditing={isTranscriptEditing}
              onEditToggle={handleEnterTranscriptEdit}
              onSaveEdit={handleSaveTranscriptEdit}
              draftTranscript={draftTranscript}
              onDraftChange={setDraftTranscript}
              onCancelEdit={handleCancelTranscriptEdit}
            />

            <section className="panel flex h-full flex-col p-6 sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-indigo-200">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-200/80">
                    Stage 4
                  </p>
                  <h2 className="section-title mt-2">Get AI Feedback</h2>
                </div>
              </div>

              <p className="section-copy">
                When you are happy with your answer, send it to Interview Mirror for structured
                feedback on structure, clarity, and filler words.
              </p>

              <div className="mt-6 space-y-3">
                <Button
                  className="w-full"
                  disabled={!speech.transcript.trim()}
                  icon={ArrowRight}
                  loading={generateFeedbackLoading}
                  onClick={handleGenerateFeedback}
                >
                  {generateFeedbackLoading ? "Analyzing answer..." : "Generate Feedback"}
                </Button>
                <ErrorMessage message={generateFeedbackError} />
              </div>
            </section>
          </div>
        </div>
      ) : null}

      {stage === STAGE.FEEDBACK && feedback ? (
        <div className="space-y-6">
          <ScoreCard score={feedback.overallScore} />

          <div className="grid gap-5 lg:grid-cols-2">
            <FeedbackCard icon={ListChecks} title="Structure">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <p className="text-sm font-medium text-violet-200/80">Score</p>
                <p className="text-base font-semibold text-white">
                  {feedback.structure.score.toFixed(1)} / 10
                </p>
              </div>
              <p className="leading-6">{feedback.structure.feedback}</p>
            </FeedbackCard>

            <FeedbackCard icon={MessageCircleHeart} title="Clarity">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <p className="text-sm font-medium text-violet-200/80">Score</p>
                <p className="text-base font-semibold text-white">
                  {feedback.clarity.score.toFixed(1)} / 10
                </p>
              </div>
              <p className="leading-6">{feedback.clarity.feedback}</p>
            </FeedbackCard>

            <FeedbackCard icon={MessageSquarePlus} title="Filler Words">
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <p className="text-sm font-medium text-violet-200/80">Detected</p>
                <p className="text-base font-semibold text-white">{feedback.fillerWords.count}</p>
              </div>
              {feedback.fillerWords.examples.length > 0 ? (
                <div>
                  <p className="mb-3 text-sm font-medium text-violet-200/80">Try swapping these next time:</p>
                  <div className="flex flex-wrap gap-2">
                    {feedback.fillerWords.examples.map((word) => (
                      <span
                        key={word}
                        className="chip-rose"
                      >
                        {word}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="leading-6 text-emerald-200">
                  ✨ Chef's kiss — no filler words were detected in this answer.
                </p>
              )}
            </FeedbackCard>

            <FeedbackCard icon={Lightbulb} title="Gentle Suggestions">
              <ul className="space-y-3">
                {feedback.suggestions.map((suggestion, index) => (
                  <li
                    key={suggestion}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 text-xs font-semibold text-fuchsia-100">
                      {index + 1}
                    </span>
                    <p className="leading-6">{suggestion}</p>
                  </li>
                ))}
              </ul>
            </FeedbackCard>
          </div>

          <section className="panel p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 via-fuchsia-500/15 to-amber-300/15 text-fuchsia-100 shadow-glow">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200/80">
                  You did the thing ✿
                </p>
                <h2 className="section-title mt-2">Keep going — every answer gets a little better</h2>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button icon={MessageSquarePlus} onClick={handlePracticeAnotherQuestion} variant="secondary">
                Practice another question
              </Button>
              <Button onClick={handleResetFlow} variant="ghost">
                Start with a new job description
              </Button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}

export default Practice;
