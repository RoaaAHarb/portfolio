"use client"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-8 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        <p className="text-sm">
          © {new Date().getFullYear()} Porfolio. All rights reserved.
        </p>

        <div className="flex gap-5 text-xl">
          <a href="mailto:your@email.com" className="hover:text-blue-500">
            <FaEnvelope />
          </a>
          <a href="https://github.com/yourusername" target="_blank" className="hover:text-blue-500">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" className="hover:text-blue-500">
            <FaLinkedin />
          </a>
        </div>

      </div>
    </footer>
  )
}
