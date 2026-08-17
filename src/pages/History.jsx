import { ArrowRight, History as HistoryIcon, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import HistoryCard from "../components/HistoryCard";
import { getSessions } from "../utils/storage";

function History() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    setSessions(getSessions());
  }, []);

  return (
    <div className="container max-w-6xl space-y-8">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200/80">
            A little time capsule ✿
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Your Practice Moments</h1>
          <p className="max-w-2xl text-violet-100/80">
            Every answer you spoke up for is saved here. Flip back through, smile at the older ones,
            and notice how far you've already come.
          </p>
        </div>
        <Button icon={Sparkles}>
          <Link to="/practice">Start a new practice</Link>
        </Button>
      </section>

      {sessions.length === 0 ? (
        <section className="panel p-10 text-center sm:p-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-fuchsia-300/25 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/15 to-amber-300/15 text-fuchsia-100 shadow-glow">
            <HistoryIcon className="h-7 w-7" />
          </div>
          <h2 className="mt-6 text-2xl font-semibold tracking-tight text-white">
            Your book of practice moments is empty
          </h2>
          <p className="mx-auto mt-3 max-w-md text-violet-100/80">
            The first answer is always the bravest. Try a quick practice — even 30 seconds out loud
            is a real win you'll thank yourself for later.
          </p>
          <div className="mt-8">
            <Button className="px-6 py-3.5 text-base" icon={ArrowRight}>
              <Link to="/practice">Start a gentle practice</Link>
            </Button>
          </div>
        </section>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sessions.map((session) => (
            <HistoryCard key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
