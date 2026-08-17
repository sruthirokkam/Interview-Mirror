import { Mic, MicOff, RotateCcw, Waves } from "lucide-react";
import Button from "./Button";
import ErrorMessage from "./ErrorMessage";

function SpeechRecorder({ error, isListening, isSupported, onReset, onStart, onStop }) {
  return (
    <section className="panel p-6 sm:p-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-indigo-200/80">Stage 3</p>
          <h2 className="section-title mt-2">Speak your answer</h2>
          <p className="section-copy mt-2 max-w-2xl">
            Use your microphone to answer naturally. Your transcript updates live as you speak.
          </p>
        </div>

        <div
          className={[
            "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold",
            isListening ? "bg-emerald-500/15 text-emerald-100" : "bg-white/5 text-slate-300",
          ].join(" ")}
        >
          <Waves className={`h-4 w-4 ${isListening ? "animate-pulse" : ""}`} />
          {isListening ? "Listening..." : "Ready to record"}
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <Button
          className={`flex-1 py-4 text-base ${isListening ? "bg-rose-500 hover:bg-rose-400 focus-visible:ring-rose-400" : ""}`}
          disabled={!isSupported}
          icon={isListening ? MicOff : Mic}
          onClick={isListening ? onStop : onStart}
        >
          {isListening ? "Stop Speaking" : "Start Speaking"}
        </Button>
        <Button className="sm:w-auto" icon={RotateCcw} onClick={onReset} variant="ghost">
          Reset Transcript
        </Button>
      </div>

      {!isSupported ? (
        <div className="mt-4">
          <ErrorMessage message="Speech recognition is not supported in this browser. Please try Chrome or another supported browser." />
        </div>
      ) : null}

      <div className="mt-4">
        <ErrorMessage message={error} />
      </div>
    </section>
  );
}

export default SpeechRecorder;
