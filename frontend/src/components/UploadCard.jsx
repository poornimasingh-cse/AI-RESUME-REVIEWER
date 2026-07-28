import { uploadResume } from "../api/resumeApi";
import { useState } from "react";
import {
  Upload,
  FileText,
  ShieldCheck,
  MessageSquareText,
  Briefcase,
  CheckCircle2,
} from "lucide-react";

import { motion } from "framer-motion";

function UploadCard({ setResult }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
  if (!file) {
    alert("Please upload your resume first.");
    return;
  }

  setLoading(true);

  try {
    const result = await uploadResume(file);

    console.log(result);

    setResult(result);

  } catch (error) {
    console.error("Full Error:", error);

    if (error.response) {
      console.log("Response Data:", error.response.data);
      console.log("Status:", error.response.status);
    }

    alert(error.response?.data?.detail || error.message);
  } finally {
    setLoading(false);
  }
};
  return (
    <section className="w-full max-w-4xl px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 0.4,
        }}
        className="
          rounded-3xl
          border
          border-white/20
          bg-white/10
          backdrop-blur-xl
          shadow-[0_20px_80px_rgba(0,0,0,0.5)]
          overflow-hidden
        "
      >
        {/* HEADER */}

        <div
          className="
            p-8
            bg-gradient-to-r
            from-blue-600/90
            via-indigo-600/90
            to-purple-600/90
          "
        >
          <div className="flex items-center gap-5">
            <div
              className="
                p-4
                rounded-2xl
                bg-white/20
                backdrop-blur
              "
            >
              <Upload size={35} />
            </div>

            <div>
              <h2 className="text-3xl font-bold">Upload Resume</h2>

              <p className="text-blue-100 mt-1">
                AI Powered Resume Intelligence
              </p>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* DROP AREA */}

          <motion.label
            whileHover={{
              scale: 1.02,
            }}
            className="
              flex
              flex-col
              items-center
              justify-center
              rounded-3xl
              border-2
              border-dashed
              border-blue-400/50
              bg-black/20
              py-12
              cursor-pointer
              hover:bg-white/10
              transition
            "
          >
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={handleFileChange}
            />

            {!file ? (
              <>
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2,
                  }}
                >
                  <FileText size={70} className="text-blue-400" />
                </motion.div>

                <h3 className="mt-6 text-2xl font-bold text-white">
                  Drag & Drop Resume
                </h3>

                <p className="mt-2 text-slate-300">
                  or click to browse your file
                </p>

                <div
                  className="
                    mt-6
                    px-7
                    py-3
                    rounded-xl
                    bg-blue-600
                    font-semibold
                    shadow-lg
                  "
                >
                  Browse Resume
                </div>

                <p className="mt-5 text-sm text-slate-400">
                  PDF / DOCX • Max 5MB
                </p>
              </>
            ) : (
              <motion.div
                initial={{
                  scale: 0,
                }}
                animate={{
                  scale: 1,
                }}
                className="text-center"
              >
                <CheckCircle2
                  size={65}
                  className="mx-auto text-green-400"
                />

                <h3 className="mt-4 text-2xl font-bold text-green-400">
                  Resume Selected
                </h3>

                <div className="mt-2 text-slate-200">
                  <p className="font-medium break-all">{file.name}</p>

                  <p className="text-sm text-slate-400 mt-1">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>

                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setFile(null);
                  }}
                  className="
                    mt-5
                    px-5
                    py-2
                    rounded-lg
                    bg-red-500/20
                    text-red-300
                    hover:bg-red-500/30
                    transition
                  "
                >
                  Remove Resume
                </button>
              </motion.div>
            )}
          </motion.label>

          {/* BUTTON */}

          <motion.button
            whileHover={{
              scale: loading ? 1 : 1.02,
            }}
            whileTap={{
              scale: loading ? 1 : 0.98,
            }}
            onClick={handleAnalyze}
            disabled={loading}
            className={`
              mt-8
              w-full
              rounded-2xl
              py-4
              text-lg
              font-semibold
              bg-gradient-to-r
              from-blue-600
              via-indigo-600
              to-purple-600
              shadow-xl
              transition-all
              duration-300
              ${
                loading
                  ? "opacity-80 cursor-not-allowed"
                  : "hover:shadow-2xl"
              }
            `}
          >
            {loading ? (
              <div className="flex justify-center items-center gap-3">
                <div
                  className="
                    h-5
                    w-5
                    rounded-full
                    border-2
                    border-white
                    border-t-transparent
                    animate-spin
                  "
                />

                Analyzing Resume...
              </div>
            ) : (
              "🚀 Analyze with AI"
            )}
          </motion.button>

          {/* TRUST INDICATORS */}

          <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-green-400" />
              Secure Processing
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-blue-400" />
              AI Powered
            </div>

            <div className="flex items-center gap-2">
              <FileText size={16} className="text-purple-400" />
              No Resume Stored
            </div>
          </div>

          {/* FEATURES */}

          <div
            className="
              mt-10
              grid
              md:grid-cols-3
              gap-5
            "
          >
            {[
              {
                icon: <ShieldCheck />,
                title: "ATS Score",
                text: "AI powered resume compatibility score",
              },
              {
                icon: <MessageSquareText />,
                title: "Resume Q&A",
                text: "Ask anything about your resume",
              },
              {
                icon: <Briefcase />,
                title: "Career Insights",
                text: "Find skills and job recommendations",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/5
                  p-6
                  text-center
                  backdrop-blur
                  transition-all
                  duration-300
                  hover:shadow-2xl
                  hover:border-blue-500/30
                "
              >
                <div className="flex justify-center text-blue-400">
                  {item.icon}
                </div>

                <h3 className="mt-4 font-bold text-lg">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default UploadCard;