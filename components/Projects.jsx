"use client"
import { motion } from "framer-motion"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"

const projects = [
  {
    title: "AI Damage Classifier",
    description: "AI model to classify building damages from images using deep learning.",
    tech: ["Python", "TensorFlow", "Computer Vision"],
    github: "https://github.com/USERNAME/ai-damage-classifier",
    live: "#"
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with Next.js and Tailwind CSS.",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    github: "https://github.com/USERNAME/portfolio",
    live: "#"
  },
  {
    title: "Data Dashboard",
    description: "Interactive dashboard for data analysis and visualization.",
    tech: ["React", "Chart.js", "API"],
    github: "https://github.com/USERNAME/data-dashboard",
    live: "#"
  }
]

export default function Projects() {
  return (
    <section id="projects" className="bg-black text-white py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-lg hover:scale-105 transition"
          >
            <h3 className="text-xl font-bold mb-2 text-pink-400">
              {project.title}
            </h3>

            <p className="text-gray-300 mb-4">
              {project.description}
            </p>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="text-sm bg-pink-500/20 text-pink-400 px-3 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <a
                href={project.github}
                target="_blank"
                className="flex items-center gap-2 text-sm border border-pink-400 px-4 py-2 rounded hover:bg-pink-400 hover:text-black transition"
              >
                <FaGithub /> GitHub
              </a>

              {project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  className="flex items-center gap-2 text-sm border border-gray-400 px-4 py-2 rounded hover:bg-white hover:text-black transition"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
