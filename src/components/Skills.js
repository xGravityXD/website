"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Python", level: 90 },
  { name: "Machine Learning", level: 85 },
  { name: "TensorFlow / PyTorch", level: 80 },
  { name: "JavaScript", level: 75 },
  { name: "Flask / Web Dev", level: 70 },
  { name: "Data Science", level: 85 },
];

export default function Skills() {
  return (
    <div className="min-h-screen bg-black text-white px-10 py-32">

      <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-purple-400 to-cyan-400 text-transparent bg-clip-text">
        Skills
      </h2>

      <div className="max-w-4xl mx-auto space-y-8">

        {skills.map((skill, i) => (
          <div key={i}>
            <div className="flex justify-between mb-2">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="w-full h-3 bg-gray-800 rounded-full">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: skill.level + "%" }}
                transition={{ duration: 1 }}
                className="h-3 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
              />
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}