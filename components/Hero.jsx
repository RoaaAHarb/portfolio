"use client"
import { motion } from "framer-motion"

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-black to-gray-900 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          <span className="text-blue-500">Sulaiman</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
          Civil Engineer & Project Management Specialist  
          <br />
          Bridging engineering, sustainability, and digital systems to build efficient, data-driven solutions.
        </p>

        <div className="flex justify-center gap-4">
          <a
            href="#projects"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="border border-gray-400 hover:bg-blue-700 px-6 py-3 rounded-xl transition"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  )
}
