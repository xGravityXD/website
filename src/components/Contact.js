"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-6">

      <h2 className="text-5xl font-bold mb-10 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
        Contact Me
      </h2>

      <form className="w-full max-w-xl space-y-6">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 bg-white/5 border border-cyan-500/20 rounded-xl outline-none"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-4 bg-white/5 border border-cyan-500/20 rounded-xl outline-none"
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full p-4 bg-white/5 border border-cyan-500/20 rounded-xl outline-none"
        />

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-10 py-4 bg-cyan-500 text-black rounded-full font-semibold"
        >
          Send Message
        </motion.button>

      </form>

    </div>
  );
}