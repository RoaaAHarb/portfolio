"use client"
import { motion } from "framer-motion"
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa"

export default function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-b from-gray-900 to-black text-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-6"
        >
          Contact Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-400 mb-12"
        >
          I’m open to opportunities, collaborations, and interesting projects.
          Feel free to reach out!
        </motion.p>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gray-900 p-8 rounded-xl shadow-lg space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-black border border-gray-700 rounded px-4 py-3 focus:outline-none focus:border-blue-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="bg-black border border-gray-700 rounded px-4 py-3 focus:outline-none focus:border-blue-400"
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            className="w-full bg-black border border-gray-700 rounded px-4 py-3 focus:outline-none focus:border-blue-400"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
            className="w-full bg-black border border-gray-700 rounded px-4 py-3 focus:outline-none focus:border-blue-400"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded transition"

          >
            Send Message
          </button>
        </motion.form>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mt-10 text-2xl">
          <a href="mailto:your@email.com" className="hover:text-blue-400">
            <FaEnvelope />
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" className="hover:text-blue-400">
            <FaLinkedin />
          </a>
          <a href="https://github.com/yourusername" target="_blank" className="hover:text-blue-400">
            <FaGithub />
          </a>
        </div>

      </div>
    </section>
  )
}
