import { FileText } from "lucide-react";
import Button from "./Button";
import ErrorMessage from "./ErrorMessage";

function JobDescriptionInput({ value, onChange, onSubmit, loading, error }) {
  return (
    <section className="panel p-6 sm:p-8">
      <div className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-200">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-200/80">Stage 1</p>
          <h2 className="section-title mt-2">Paste Job Description</h2>
          <p className="section-copy mt-2 max-w-2xl">
            Paste the role description you want to prepare for. Interview Mirror will extract the position,
            identify the key skills, and generate personalized interview questions.
          </p>
        </div>
      </div>

      <label className="mb-3 block text-sm font-medium text-slate-200" htmlFor="job-description">
        Job description
      </label>
      <textarea
        className="min-h-64 w-full rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-400/60 focus:ring-2 focus:ring-indigo-400/30"
        id="job-description"
        onChange={(event) => onChange(event.target.value)}
        placeholder="Paste the job description here..."
        value={value}
      />

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-400">Aim for the full role summary, responsibilities, and required skills.</p>
        <Button disabled={!value.trim()} loading={loading} onClick={onSubmit}>
          {loading ? "Generate Questions..." : "Generate Questions"}
        </Button>
      </div>

      <div className="mt-4">
        <ErrorMessage message={error} />
      </div>
    </section>
  );
}

export default JobDescriptionInput;
