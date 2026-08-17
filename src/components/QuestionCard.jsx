import { ArrowRight, MessageSquareQuote } from "lucide-react";
import Button from "./Button";

function QuestionCard({ index, question, onPractice }) {
  return (
    <article className="panel flex h-full flex-col justify-between p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-400/30 hover:bg-white/[0.065]">
      <div>
        <div className="mb-6 flex items-center justify-between">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-slate-300">
            {(index + 1).toString().padStart(2, "0")}
          </span>
          <MessageSquareQuote className="h-5 w-5 text-indigo-200" />
        </div>

        <p className="text-base leading-7 text-slate-100">{question}</p>
      </div>

      <div className="mt-8">
        <Button className="w-full sm:w-auto" icon={ArrowRight} onClick={onPractice} variant="secondary">
          Practice
        </Button>
      </div>
    </article>
  );
}

export default QuestionCard;
