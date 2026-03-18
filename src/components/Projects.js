"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "LLM Knowledge Graph Builder",
    desc: "AI system to structure academic content using NLP & LLM",
  },
  {
    title: "Intelligent GO Search",
    desc: "AI search platform for Kerala health data",
  },
  {
    title: "Disaster Relief Platform",
    desc: "Web system for disaster reporting & management",
  },
  {
    title: "Arduino Obstacle Car",
    desc: "Autonomous vehicle using ultrasonic sensors",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen bg-black text-white px-10 py-32">

      <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-8 border border-cyan-500/20 rounded-2xl backdrop-blur-md bg-white/5 hover:scale-105 hover:border-cyan-400 transition"
          >
            <h3 className="text-2xl font-bold mb-4">{p.title}</h3>
            <p className="text-gray-400">{p.desc}</p>

            <button className="mt-6 px-6 py-2 bg-cyan-500 text-black rounded-full">
              View Details
            </button>
          </motion.div>
        ))}

      </div>
    </div>
  );
}