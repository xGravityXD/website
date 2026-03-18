"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Chatbot() {

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi 👋 I am Abhishek's AI Assistant. Ask about skills, projects, resume.", bot: true }
  ]);

  const sendMessage = (text) => {
    const userMsg = { text, bot: false };

    let reply = "You can explore Abhishek's projects and skills on this website.";

    if (text.toLowerCase().includes("skills"))
      reply = "Abhishek is skilled in Python, Machine Learning, Data Science and Web Development.";

    if (text.toLowerCase().includes("projects"))
      reply = "He built AI Knowledge Graph, GO Search App, Disaster Platform and IoT Car.";

    if (text.toLowerCase().includes("resume"))
      reply = "You can download resume from Resume section.";

    setMessages([...messages, userMsg, { text: reply, bot: true }]);
  };

  return (
    <>
      {/* Floating Button */}
      <div
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-cyan-500 w-14 h-14 rounded-full flex items-center justify-center cursor-pointer z-50"
      >
        🤖
      </div>

      {/* Chat Window */}
      {open && (
        <motion.div
          initial={{ y: 200 }}
          animate={{ y: 0 }}
          className="fixed bottom-24 right-6 w-80 h-96 bg-black border border-cyan-500/30 rounded-2xl p-4 z-50 flex flex-col"
        >
          <div className="flex-1 overflow-y-auto space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-xl text-sm ${
                  m.bot ? "bg-white/10 text-white" : "bg-cyan-500 text-black self-end"
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div className="mt-3 flex gap-2">
            <input
              type="text"
              placeholder="Ask something..."
              className="flex-1 p-2 bg-white/5 rounded-lg outline-none"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage(e.target.value);
                  e.target.value = "";
                }
              }}
            />
          </div>
        </motion.div>
      )}
    </>
  );
}