function ATSCard({ score }) {
  let color = "text-red-400";
  let label = "Needs Improvement";

  if (score >= 80) {
    color = "text-green-400";
    label = "Excellent";
  } else if (score >= 60) {
    color = "text-yellow-400";
    label = "Good";
  }

  return (
    <div className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-8 text-center">
      <p className="text-slate-400 uppercase tracking-widest text-sm">
        ATS Score
      </p>

      <h1 className={`text-7xl font-bold mt-4 ${color}`}>
        {score}
      </h1>

      <p className={`mt-4 text-xl font-semibold ${color}`}>
        {label}
      </p>
    </div>
  );
}

export default ATSCard;