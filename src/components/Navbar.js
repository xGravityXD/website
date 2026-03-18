"use client";

import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.div
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/5 border-b border-cyan-500/20"
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
          Abk
        </h1>

        <div className="space-x-8 text-gray-300">
          <a href="#" className="hover:text-cyan-400">Home</a>
          <a href="#" className="hover:text-cyan-400">Projects</a>
          <a href="#" className="hover:text-cyan-400">Skills</a>
          <a href="#" className="hover:text-cyan-400">Contact</a>
        </div>

      </div>
    </motion.div>
  );
}