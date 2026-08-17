import QuestionCard from "./QuestionCard";

const chipStyles = [
  "chip-lavender",
  "chip-rose",
  "chip-cream",
  "chip-sage",
];

function QuestionList({ jobTitle, skills, questions, onSelectQuestion }) {
  return (
    <section className="space-y-6">
      <div className="panel p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-200/80">Stage 2</p>
            <h2 className="section-title mt-2">Pick a question — you've got this ✿</h2>
            <p className="section-copy mt-2 max-w-2xl">
              These questions are tailored to the role. Answer the one that feels a little scary — that's usually where the best growth happens.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-white">{jobTitle}</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={skill}
                  className={chipStyles[index % chipStyles.length]}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {questions.map((question, index) => (
          <QuestionCard key={question} index={index} onPractice={() => onSelectQuestion(question)} question={question} />
        ))}
      </div>
    </section>
  );
}

export default QuestionList;
