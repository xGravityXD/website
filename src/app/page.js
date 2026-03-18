"use client";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Github from "../components/Github";
import Resume from "../components/Resume";
import Contact from "../components/Contact";
import Chatbot from "../components/Chatbot";

export default function Home() {

  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">
<Navbar />
<Projects />
<Skills />
<Github />
<Resume />
<Contact />
<Chatbot />
      <Particles
        init={particlesInit}
        options={{
          background: { color: "#000" },
          particles: {
            number: { value: 70 },
            color: { value: "#00ffff" },
            links: { enable: true, color: "#00ffff" },
            move: { enable: true, speed: 1 }
          }
        }}
        className="absolute inset-0"
      />

      <div className="flex flex-col justify-center items-center h-screen relative z-10 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-7xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 text-transparent bg-clip-text"
        >
          Abhishek Krishna
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-2xl text-gray-400"
        >
          AI Engineer • Software Developer • ML Enthusiast
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          className="mt-10 px-10 py-4 bg-cyan-500 rounded-full text-black font-semibold"
        >
          View Projects
        </motion.button>

      </div>
    </div>
  );
}