import React from "react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-white/60">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 flex flex-col lg:flex-row items-center gap-10">
        
        {/* Left content */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-sky-700 leading-tight mb-4">
            Build products users love
          </h1>

          <p className="text-lg text-slate-600 mb-6 max-w-xl">
            We combine design, engineering and growth to turn great ideas into
            delightful digital products. Clean UI, fast performance, and real business results.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-3 rounded-lg bg-sky-600 text-white font-medium shadow hover:bg-sky-700 transition"
            >
              Get in Touch
            </a>

            <a
              href="#work"
              className="inline-flex items-center px-4 py-3 rounded-lg border border-slate-200 text-slate-700 bg-white hover:bg-slate-50 transition"
            >
              See our Work
            </a>
          </div>
        </div>

        {/* Right block (decorative circle) */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <div className="w-72 h-72 rounded-full bg-sky-100 flex items-center justify-center shadow-lg">
            <div className="text-sky-700 font-bold text-6xl">EZ</div>
          </div>
        </div>
      </div>
    </section>
  );
}
