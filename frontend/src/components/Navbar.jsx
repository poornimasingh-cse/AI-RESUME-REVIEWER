import { BrainCircuit, Info } from "lucide-react";
import { FaGithub } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
        
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="bg-blue-600 p-3 rounded-2xl text-white shadow-lg shadow-blue-500/20">
            <BrainCircuit size={28} />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-slate-800">
              AI Resume Intelligence
            </h1>

            <p className="text-slate-500">
              Smart Resume Analysis
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-8 text-slate-600">
          <button className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:text-blue-600 hover:scale-105">
            <Info size={18} />
            <span>About</span>
          </button>

          <button className="flex items-center gap-2 cursor-pointer transition-all duration-300 hover:text-blue-600 hover:scale-105">
            <FaGithub size={18} />
            <span>GitHub</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;