function FeedbackCard({ title, icon: Icon, children }) {
  return (
    <section className="panel h-full p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 text-indigo-200">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
      </div>
      <div className="space-y-4 text-sm text-slate-200">{children}</div>
    </section>
  );
}

export default FeedbackCard;
