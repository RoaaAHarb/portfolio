"use client"
import { motion } from "framer-motion"
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaDatabase
} from "react-icons/fa"
import { SiNextdotjs, SiTailwindcss, SiTensorflow } from "react-icons/si"

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", icon: <FaReact /> },
      { name: "Next.js", icon: <SiNextdotjs /> },
      { name: "Tailwind", icon: <SiTailwindcss /> }
    ]
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", icon: <FaNodeJs /> },
      { name: "Databases", icon: <FaDatabase /> }
    ]
  },
  {
    category: "AI / Data",
    items: [
      { name: "Python", icon: <FaPython /> },
      { name: "TensorFlow", icon: <SiTensorflow /> }
    ]
  },
  {
    category: "Tools",
    items: [
      { name: "Git", icon: <FaGitAlt /> }
    ]
  }
]

export default function Skills() {
  return (
    <section id="skills" className="bg-gradient-to-b from-black to-gray-900 text-white py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        Skills
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skills.map((group, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-semibold mb-4 text-blue-500">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-4">
              {group.items.map((skill, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 bg-black border border-gray-700 px-4 py-2 rounded-lg hover:border-blue-400 hover:scale-105 transition"
                >
                  <span className="text-blue-500 text-xl">
                    {skill.icon}
                  </span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
