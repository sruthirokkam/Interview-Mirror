import { ArrowRight, BrainCircuit, Heart, MessageSquareText, Mic2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../components/Button";

const features = [
  {
    icon: BrainCircuit,
    title: "Personalized Questions",
    description:
      "Paste any job description and Interview Mirror extracts the role, skills, and generates thoughtful interview questions in seconds.",
  },
  {
    icon: Mic2,
    title: "Gentle Voice Practice",
    description:
      "Answer out loud using your microphone. Live transcription captures every word so you can focus on speaking naturally, not note-taking.",
  },
  {
    icon: Heart,
    title: "Kind AI Feedback",
    description:
      "Get a friendly scorecard covering structure, clarity, and filler words with encouraging suggestions that celebrate progress over perfection.",
  },
];

function Home() {
  return (
    <div className="container space-y-24 pt-10 sm:pt-16">
      <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-300/30 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/15 to-amber-300/15 px-4 py-2 text-xs font-semibold text-fuchsia-100 shadow-glow">
            <Sparkles className="h-3.5 w-3.5" />
            Interview practice that feels like a friend
          </div>

          <div className="space-y-5">
            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Be kinder to yourself.
              <br />
              <span className="text-gradient-soft">Then nail the interview.</span>
            </h1>
            <p className="max-w-xl text-lg leading-7 text-violet-100/80">
              Turn any job description into a cozy, low-pressure voice practice. Answer out loud,
              watch your transcript bloom in real time, and get warm, encouraging feedback you'll
              actually want to read.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button className="px-6 py-3.5 text-base" icon={ArrowRight}>
              <Link to="/practice">Start Practicing</Link>
            </Button>
            <Button className="px-6 py-3.5 text-base" variant="ghost">
              <a href="#features">Learn more</a>
            </Button>
          </div>

          <div className="flex items-center gap-6 pt-2 text-sm text-violet-200/80">
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              No signup required
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <div className="h-1.5 w-1.5 rounded-full bg-fuchsia-300" />
              Works in your browser
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 -z-10 bg-[radial-gradient(circle,rgba(244,114,182,0.22),transparent_60%)]" />
          <div className="panel relative overflow-hidden p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200/80">
                  A quick preview
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">Your Friendly Feedback</h3>
              </div>
              <div className="rounded-2xl border border-fuchsia-300/25 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/15 to-amber-300/15 px-4 py-3 shadow-glow">
                <p className="text-2xl font-semibold text-white">8.6 / 10</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-200/80">
                  Question
                </p>
                <p className="mt-3 text-sm leading-6 text-violet-50/90">
                  Tell me about a time you debugged a tricky performance issue on the frontend.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-violet-200/80">Structure</p>
                    <p className="text-sm font-semibold text-white">8.5</p>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400" />
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-medium text-violet-200/80">Clarity</p>
                    <p className="text-sm font-semibold text-white">8.8</p>
                  </div>
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-rose-400 to-amber-300" />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-200/80">
                  Little wins + gentle tweaks
                </p>
                <ul className="mt-3 space-y-2 text-sm text-violet-50/90">
                  <li className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-300" />
                    Lovely storytelling flow — loved the specific impact of your fix ✨
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-300" />
                    Try naming one profiling tool you used next time.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-10" id="features">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200/80">
            How it feels
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Practice in three gentle steps
          </h2>
          <p className="mt-4 text-violet-100/80">
            Interview Mirror turns silent cramming into cozy voice practice with feedback that
            lifts you up instead of tearing you down.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="panel p-6 sm:p-8">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-fuchsia-300/25 bg-gradient-to-br from-violet-500/20 via-fuchsia-500/15 to-amber-300/15 text-fuchsia-100 shadow-glow">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-violet-100/80">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="panel overflow-hidden">
        <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.2fr,1fr] lg:p-16">
          <div className="absolute -left-16 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-fuchsia-500/15 blur-3xl" />
          <div className="space-y-5">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to feel confident in your next interview? ✿
            </h2>
            <p className="max-w-xl text-violet-100/80">
              Grab a job description, grab your microphone, and start practicing in under a minute.
              Every answer stays saved on your device so you can watch yourself grow.
            </p>
            <div className="pt-2">
              <Button className="px-6 py-3.5 text-base" icon={ArrowRight}>
                <Link to="/practice">Start Practice Session</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/10 p-5">
                <p className="text-3xl font-bold text-white">4–5</p>
                <p className="mt-1 text-sm text-violet-200/80">Questions per session</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-rose-400/10 to-amber-300/10 p-5">
                <p className="text-3xl font-bold text-white">✿</p>
                <p className="mt-1 text-sm text-violet-200/80">Encouragement always</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
