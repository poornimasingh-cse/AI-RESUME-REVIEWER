import { motion } from "framer-motion";
import {
  Award,
  Code2,
  CircleX,
  ShieldCheck,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";

import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

function Dashboard({ result }) {
  const score = result.resume_score ?? 0;

  const getScoreColor = (score) => {
    if (score >= 80) return "#22c55e";
    if (score >= 60) return "#facc15";
    return "#ef4444";
  };

  const getScoreText = (score) => {
    if (score >= 80) return "Excellent Resume ⭐";
    if (score >= 60) return "Good Resume 👍";
    return "Needs Improvement";
  };

  const cardClass = `
    rounded-3xl
    border
    border-white/10
    bg-white/5
    backdrop-blur-xl
    p-8
    transition-all
    duration-300
    hover:scale-[1.02]
    hover:border-blue-500/40
    hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-7xl mx-auto px-6 pb-20"
    >
      {/* Header */}

      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold">
          AI Resume Intelligence Dashboard
        </h1>

        <p className="text-slate-400 mt-4 text-lg">
          Personalized ATS analysis powered by Gemini AI and Retrieval-Augmented
          Generation (RAG).
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        {/* Resume Score */}

        <div className={cardClass}>
          <div className="flex items-center gap-3 mb-8">
            <Award className="text-green-400" />
            <h2 className="text-2xl font-bold">Resume Score</h2>
          </div>

          <div className="flex flex-col items-center">

            <div className="w-48 h-48">

              <CircularProgressbar
                value={score}
                text={`${score}`}
                styles={buildStyles({
                  textColor: "#ffffff",
                  pathColor: getScoreColor(score),
                  trailColor: "#334155",
                })}
              />

            </div>

            <p
              className="mt-6 text-xl font-semibold"
              style={{ color: getScoreColor(score) }}
            >
              {getScoreText(score)}
            </p>

          </div>
        </div>

        {/* Missing Skills */}

        <div className={cardClass}>
          <div className="flex items-center gap-3 mb-6">
            <CircleX className="text-red-400" />

            <h2 className="text-2xl font-bold">
              Missing Skills
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">

            {(result.missing_skills || []).map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-red-500/20 border border-red-500/30 text-red-300"
              >
                {skill}
              </span>
            ))}

          </div>
        </div>

        {/* Technical Skills */}

        <div className={cardClass}>
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="text-blue-400" />

            <h2 className="text-2xl font-bold">
              Technical Skills
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">

            {(result.technical_skills || []).map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-300"
              >
                {skill}
              </span>
            ))}

          </div>
        </div>

        {/* ATS Improvements */}

        <div className={cardClass}>
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="text-yellow-400" />

            <h2 className="text-2xl font-bold">
              ATS Improvements
            </h2>
          </div>

          <div className="space-y-4">

            {(result.ats_improvements || []).map((item, index) => (
              <div
                key={index}
                className="rounded-xl bg-blue-500/10 border border-blue-500/20 p-4"
              >
                📈 {item}
              </div>
            ))}

          </div>
        </div>

        {/* Strengths */}

        <div className={cardClass}>
          <div className="flex items-center gap-3 mb-6">
            <ShieldCheck className="text-green-400" />

            <h2 className="text-2xl font-bold">
              Strengths
            </h2>
          </div>

          <div className="space-y-4">

            {(result.strengths || []).map((item, index) => (
              <div
                key={index}
                className="rounded-xl bg-green-500/10 border border-green-500/20 p-4"
              >
                ✅ {item}
              </div>
            ))}

          </div>
        </div>

        {/* Weaknesses */}

        <div className={cardClass}>
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="text-yellow-400" />

            <h2 className="text-2xl font-bold">
              Weaknesses
            </h2>
          </div>

          <div className="space-y-4">

            {(result.weaknesses || []).map((item, index) => (
              <div
                key={index}
                className="rounded-xl bg-yellow-500/10 border border-yellow-500/20 p-4"
              >
                ⚠️ {item}
              </div>
            ))}

          </div>
        </div>

        {/* Overall Feedback */}

        <div className={`${cardClass} lg:col-span-2`}>
          <div className="flex items-center gap-3 mb-6">
            <Lightbulb className="text-purple-400" />

            <h2 className="text-2xl font-bold">
              Overall Feedback
            </h2>
          </div>

          <p className="text-slate-300 leading-8 text-lg">
            {result.overall_feedback ||
              "No feedback generated."}
          </p>
        </div>

      </div>
    </motion.div>
  );
}

export default Dashboard;