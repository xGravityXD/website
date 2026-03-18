"use client";

import { motion } from "framer-motion";

export default function Resume() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center text-center px-6">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-5xl font-bold mb-10 bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text"
      >
        Resume
      </motion.h2>

      <p className="text-gray-400 mb-8 max-w-xl">
        Download my resume to know more about my skills, projects and experience.
      </p>

      <motion.a
        whileHover={{ scale: 1.1 }}
        href="/resume.pdf"
        download
        className="px-10 py-4 bg-cyan-500 text-black rounded-full font-semibold"
      >
        Download Resume
      </motion.a>

    </div>
  );
}