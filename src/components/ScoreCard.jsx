import { Gauge } from "lucide-react";

function ScoreCard({ score }) {
  return (
    <section className="panel overflow-hidden p-6 sm:p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200/80">Your friendly check-in</p>
          <h2 className="section-title mt-2">Great job showing up for yourself ✿</h2>
          <p className="section-copy mt-2 max-w-2xl">
            A warm snapshot of how your answer landed today for structure, clarity, and speaking quality.
            Progress over perfection, always.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-3xl border border-fuchsia-300/25 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/15 to-amber-300/10 px-6 py-5 shadow-glow">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-fuchsia-500/15 text-fuchsia-100">
            <Gauge className="h-6 w-6" />
          </div>
          <div>
            <p className="text-3xl font-semibold tracking-tight text-white">{score.toFixed(1)} / 10</p>
            <p className="text-sm text-violet-200/80">Today's answer snapshot</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScoreCard;
