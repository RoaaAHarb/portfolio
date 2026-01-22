"use client"
import { motion } from "framer-motion"
import { FaBrain, FaLaptopCode, FaChartLine } from "react-icons/fa"

export default function About() {
  return (
    <section id="about" className="bg-black text-white py-20 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-300 leading-relaxed mb-4">
            I’m a passionate <span className="text-pink-400 font-semibold">Data Scientist & AI Engineer</span> 
            with a strong background in computer engineering. I enjoy building intelligent systems 
            that turn data into real-world impact.
          </p>

          <p className="text-gray-300 leading-relaxed">
            My focus is on <span className="text-pink-400">machine learning</span>, 
            <span className="text-pink-400"> deep learning</span>, and 
            <span className="text-pink-400"> full-stack development</span>, 
            aiming to create scalable, meaningful, and user-centered solutions.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid gap-6"
        >
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-pink-400 transition">
            <FaBrain className="text-3xl text-pink-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">AI & ML</h3>
            <p className="text-gray-400">
              Building intelligent models for real-world problems using deep learning and data science.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-pink-400 transition">
            <FaLaptopCode className="text-3xl text-pink-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Full Stack</h3>
            <p className="text-gray-400">
              Developing modern web applications with React, Next.js and scalable backend systems.
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-pink-400 transition">
            <FaChartLine className="text-3xl text-pink-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Data Driven</h3>
            <p className="text-gray-400">
              Turning raw data into insights through analytics, visualization and prediction.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
