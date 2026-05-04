import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 text-white overflow-hidden relative">

      {/* Floating Background Blobs */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-3xl top-[-100px] left-[-100px] animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-3xl bottom-[-100px] right-[-100px] animate-pulse"></div>

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6 relative z-10">
        <h1 className="text-2xl font-bold tracking-wide">
          AUTOMATA
        </h1>

        <div className="space-x-8 hidden md:flex">
          <button className="hover:text-purple-400 transition">Features</button>
          <button className="hover:text-purple-400 transition">Impact</button>
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 hover:bg-white/20 transition"
          >
            Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center px-6 mt-24 relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="inline-block mb-6 px-4 py-1 text-sm rounded-full bg-white/10 backdrop-blur-md text-gray-200 border border-white/20">
            PM INTERNSHIP SCHEME · NATIONAL PLATFORM
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            AI-Powered National
            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Internship Allocation
            </span>
            Engine
          </h1>

          <p className="mt-6 text-gray-300 text-lg max-w-2xl mx-auto">
            Ensuring skill-based, fair, optimized, and transparent distribution 
            of internship opportunities across India using intelligent AI systems.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <button
              onClick={() => navigate("/login")}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 font-semibold shadow-xl hover:scale-105 transition-transform"
            >
              🎓 Student Login
            </button>

            
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="mt-32 px-10 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-16">
          Why Choose Our Platform?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">AI Matching</h3>
            <p className="text-gray-400">
              Smart skill-based internship allocation powered by advanced machine learning models.
            </p>
          </div>

          <div className="p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">Transparency</h3>
            <p className="text-gray-400">
              Fair and bias-free allocation with complete transparency and accountability.
            </p>
          </div>

          <div className="p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">Nationwide Reach</h3>
            <p className="text-gray-400">
              Connecting students, organizations, and government across India in one unified platform.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-32 py-10 text-center text-gray-500 border-t border-white/10">
        © 2026 AUTOMATA · National Internship Platform · Government of India
      </footer>
    </div>
  );
}