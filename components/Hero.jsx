"use client"

import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-purple-900 to-pink-900 text-white pt-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center px-6"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-4">
          Hi, I’m <span className="text-pink-400">Suliman</span>
        </h1>

        <p className="text-gray-300 max-w-xl mx-auto mb-8 text-lg">
          Computer Engineer & Data Scientist passionate about AI, Web Development,
          and building impactful digital products.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <a
            href="#projects"
            className="bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-lg font-semibold transition"
          >
            View Projects
          </a>

          <a
            href="/Suliman_Resume.pdf"
            download
            className="border border-pink-400 hover:bg-pink-400 hover:text-black px-6 py-3 rounded-lg transition"
          >
            Download CV
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 text-2xl">
          <a href="#" className="hover:text-pink-400 transition">
            <FaGithub />
          </a>
          <a href="#" className="hover:text-pink-400 transition">
            <FaLinkedin />
          </a>
          <a href="#" className="hover:text-pink-400 transition">
            <FaTwitter />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
