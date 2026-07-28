import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background Blur */}

      <div className="absolute -top-24 left-20 w-72 h-72 bg-blue-300 opacity-20 blur-3xl rounded-full"></div>

      <div className="absolute top-10 right-10 w-80 h-80 bg-violet-300 opacity-20 blur-3xl rounded-full"></div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="relative text-center max-w-4xl mx-auto pt-8 pb-6 px-6"
      >

        <span className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold">

          ⚡ AI Powered Resume Analysis

        </span>

        <motion.h1
          initial={{ y: 25 }}
          animate={{ y: 0 }}
          transition={{ delay: .2 }}
          className="text-7xl
font-bold leading-[0.95]
tracking-tight
bg-gradient-to-r
from-blue-400
via-purple-400
to-pink-400
bg-clip-text
text-transparent"
        >

          Analyze.

          <br />

          Improve.

          <br />

          Get Hired.

        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
          className="mt-6
max-w-2xl
text-lg
text-slate-300"
        >

          Upload your resume to receive an ATS score,
          discover missing skills, career recommendations,
          and ask AI anything about your resume.

        </motion.p>

      </motion.div>

    </section>
  );
}

export default Hero;