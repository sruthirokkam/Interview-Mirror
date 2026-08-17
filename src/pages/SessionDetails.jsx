import { ArrowLeft, Clock3, Lightbulb, ListChecks, MessageCircleHeart, MessageSquarePlus, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Button from "../components/Button";
import FeedbackCard from "../components/FeedbackCard";
import ScoreCard from "../components/ScoreCard";
import { getSessionById } from "../utils/storage";
import { formatDate } from "../utils/textUtils";

const chipStyles = [
  "chip-lavender",
  "chip-rose",
  "chip-cream",
  "chip-sage",
];

function SessionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [session, setSession] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) {
      setNotFound(true);
      return;
    }

    const found = getSessionById(id);
    if (!found) {
      setNotFound(true);
      return;
    }

    setSession(found);
  }, [id]);

  if (notFound) {
    return (
      <div className="container max-w-3xl">
        <section className="panel p-10 text-center sm:p-16">
          <h2 className="text-2xl font-semibold tracking-tight text-white">Session not found</h2>
          <p className="mx-auto mt-3 max-w-md text-violet-100/80">
            This practice moment may have flown away. Head back to your history or start a cozy new practice.
          </p>
          <div className="mt-8">
            <Button icon={ArrowLeft}>
              <Link to="/history">Back to History</Link>
            </Button>
          </div>
        </section>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="container max-w-3xl">
        <div className="panel p-10 text-center sm:p-16">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-fuchsia-400 border-t-transparent" />
          <p className="mt-4 section-copy">Brewing a warm moment...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-5xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button icon={ArrowLeft} onClick={() => navigate(-1)} variant="ghost">
          Back
        </Button>
        <Button icon={Sparkles}>
          <Link to="/practice">Start a new practice</Link>
        </Button>
      </div>

      <section className="panel p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-sm text-violet-200/80">
              <span className="inline-flex items-center gap-2">
                <Clock3 className="h-4 w-4" />
                {formatDate(session.date)}
              </span>
              {session.jobTitle ? (
                <span className="chip-lavender">
                  {session.jobTitle}
                </span>
              ) : null}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200/80">
                The question you answered ✿
              </p>
              <h1 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {session.question}
              </h1>
            </div>
            {Array.isArray(session.skills) && session.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {session.skills.map((skill, index) => (
                  <span
                    key={skill}
                    className={chipStyles[index % chipStyles.length]}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
          <div className="rounded-3xl border border-fuchsia-300/25 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/15 to-amber-300/10 px-6 py-5 text-right shadow-glow">
            <p className="text-xs uppercase tracking-[0.24em] text-fuchsia-100/80">Today's score</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-white">
              {session.feedback.overallScore.toFixed(1)}
              <span className="text-base font-medium text-violet-200/80"> / 10</span>
            </p>
          </div>
        </div>
      </section>

      <section className="panel p-6 sm:p-8">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 via-fuchsia-500/15 to-amber-300/15 text-fuchsia-100 shadow-glow">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200/80">
              Your spoken answer
            </p>
            <h2 className="section-title mt-2">Full transcript</h2>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-6">
          <p className="text-sm leading-7 text-violet-50/90">
            {session.answer || "No transcript was recorded for this session."}
          </p>
        </div>
      </section>

      <ScoreCard score={session.feedback.overallScore} />

      <div className="grid gap-5 lg:grid-cols-2">
        <FeedbackCard icon={ListChecks} title="Structure">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <p className="text-sm font-medium text-violet-200/80">Score</p>
            <p className="text-base font-semibold text-white">
              {session.feedback.structure.score.toFixed(1)} / 10
            </p>
          </div>
          <p className="leading-6">{session.feedback.structure.feedback}</p>
        </FeedbackCard>

        <FeedbackCard icon={MessageCircleHeart} title="Clarity">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <p className="text-sm font-medium text-violet-200/80">Score</p>
            <p className="text-base font-semibold text-white">
              {session.feedback.clarity.score.toFixed(1)} / 10
            </p>
          </div>
          <p className="leading-6">{session.feedback.clarity.feedback}</p>
        </FeedbackCard>

        <FeedbackCard icon={MessageSquarePlus} title="Filler Words">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
            <p className="text-sm font-medium text-violet-200/80">Detected</p>
            <p className="text-base font-semibold text-white">
              {session.feedback.fillerWords.count}
            </p>
          </div>
          {session.feedback.fillerWords.examples.length > 0 ? (
            <div>
              <p className="mb-3 text-sm font-medium text-violet-200/80">Try swapping these next time:</p>
              <div className="flex flex-wrap gap-2">
                {session.feedback.fillerWords.examples.map((word) => (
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
              ✨ Lovely — no filler words were detected in this answer.
            </p>
          )}
        </FeedbackCard>

        <FeedbackCard icon={Lightbulb} title="Gentle Suggestions">
          <ul className="space-y-3">
            {session.feedback.suggestions.map((suggestion, index) => (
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
    </div>
  );
}

export default SessionDetails;
