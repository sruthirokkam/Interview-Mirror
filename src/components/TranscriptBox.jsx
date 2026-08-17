import { Check, Edit3, Quote, X } from "lucide-react";
import Button from "./Button";

function TranscriptBox({
  transcript,
  isListening = false,
  isEditing = false,
  onEditToggle,
  onSaveEdit,
  draftTranscript,
  onDraftChange,
  onCancelEdit,
}) {
  return (
    <section className="panel h-full p-6 sm:p-8">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-indigo-200">
            <Quote className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-200/80">
              {isListening ? "Live transcript" : isEditing ? "Edit transcript" : "Your Answer"}
            </p>
            <h2 className="section-title mt-2">
              {isListening ? "Your Answer" : isEditing ? "Make adjustments" : "Your Answer"}
            </h2>
          </div>
        </div>
        {!isListening && transcript.trim() ? (
          isEditing ? (
            <div className="flex gap-2">
              <Button icon={Check} onClick={onSaveEdit} size="sm">
                Save
              </Button>
              <Button icon={X} onClick={onCancelEdit} size="sm" variant="ghost">
                Cancel
              </Button>
            </div>
          ) : (
            <Button icon={Edit3} onClick={onEditToggle} size="sm" variant="secondary">
              Edit
            </Button>
          )
        ) : null}
      </div>

      {isEditing ? (
        <textarea
          className="min-h-56 w-full resize-y rounded-3xl border border-fuchsia-400/30 bg-slate-950/60 p-5 text-sm leading-7 text-slate-100 shadow-inner shadow-fuchsia-500/10 outline-none ring-2 ring-fuchsia-400/40 placeholder:text-slate-500 focus:border-fuchsia-400/50 focus:ring-fuchsia-400/60"
          onChange={(event) => onDraftChange?.(event.target.value)}
          placeholder="Fine-tune your answer before requesting feedback..."
          value={draftTranscript}
        />
      ) : (
        <div className="min-h-56 rounded-3xl border border-white/10 bg-slate-950/60 p-5">
          <p className="text-sm leading-7 text-slate-200 whitespace-pre-wrap">
            {transcript || "Your spoken answer will appear here..."}
          </p>
        </div>
      )}

      {!isListening && transcript.trim() && !isEditing ? (
        <p className="mt-3 text-xs text-slate-400">
          Tip: Click Edit above to correct any transcription errors before generating feedback.
        </p>
      ) : null}
    </section>
  );
}

export default TranscriptBox;
