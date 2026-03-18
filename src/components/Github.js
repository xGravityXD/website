"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Github() {

  const [repos, setRepos] = useState([]);

  useEffect(() => {
fetch("https://api.github.com/users/xGravityXD/repos")
      .then(res => res.json())
      .then(data => setRepos(data));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white px-10 py-32">

      <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
        GitHub Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {repos.slice(0,6).map((repo, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 border border-cyan-500/20 rounded-2xl backdrop-blur-md bg-white/5"
          >
            <h3 className="text-xl font-bold">{repo.name}</h3>
            <p className="text-gray-400 mt-2">{repo.description}</p>

            <a
              href={repo.html_url}
              target="_blank"
              className="inline-block mt-4 px-5 py-2 bg-cyan-500 text-black rounded-full"
            >
              View Repo
            </a>
          </motion.div>
        ))}

      </div>
    </div>
  );
}