import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UploadCard from "./components/UploadCard";
import Dashboard from "./components/Dashboard";

function App() {
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (result) {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [result]);

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      <Navbar />

      <div className="relative overflow-hidden">
        {/* Background Glow */}

        <main className="relative z-10">
          <section className="pt-16 flex flex-col items-center text-center">
            <Hero />
          </section>

          <section className="mt-10 flex justify-center px-6">
            <UploadCard setResult={setResult} />
          </section>

          {result && (
            <section className="mt-12 px-6 pb-20">
              <Dashboard result={result} />
            </section>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;