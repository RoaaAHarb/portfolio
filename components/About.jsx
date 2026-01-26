"use client"
import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="px-8 py-20 bg-gradient-to-b from-black to-gray-900 text-white">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-6 text-blue-500">About</h2>
        <p className="text-lg leading-relaxed text-gray-300">
          I am a Civil Engineer with a strong interest in project management and digital systems.
          My work focuses on bridging traditional engineering practices with modern tools,
          automation, and data-driven decision making. I enjoy designing structured solutions
          for complex problems, especially in sustainability, infrastructure, and performance optimization.
        </p>
      </motion.div>
    </section>
  )
}
