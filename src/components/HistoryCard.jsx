import { ArrowRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import { formatDate, truncateText } from "../utils/textUtils";

function HistoryCard({ session }) {
  return (
    <article className="panel flex h-full flex-col justify-between p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold text-white">{session.jobTitle}</p>
            <div className="mt-2 flex items-center gap-2 text-sm text-slate-400">
              <Clock3 className="h-4 w-4" />
              <span>{formatDate(session.date)}</span>
            </div>
          </div>
          <div className="rounded-2xl border border-indigo-400/20 bg-indigo-500/10 px-3 py-2 text-right">
            <p className="text-xs uppercase tracking-[0.24em] text-indigo-100/70">Score</p>
            <p className="mt-1 text-lg font-semibold text-white">{session.feedback.overallScore.toFixed(1)} / 10</p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Question</p>
          <p className="mt-3 text-sm leading-6 text-slate-200">{truncateText(session.question, 140)}</p>
        </div>
      </div>

      <Link
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 transition hover:text-white"
        to={`/history/${session.id}`}
      >
        <span>View Details</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </article>
  );
}

export default HistoryCard;
