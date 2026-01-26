"use client"
import { motion } from "framer-motion"
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa"

export default function FeaturedProjects() {
  const projects = [
    {
      title: "Smart Construction Dashboard",
      problem: "عدم وجود لوحة مركزية لمتابعة تقدم المشاريع الإنشائية.",
      constraints: "وقت محدود + داتا غير منظمة.",
      solution: "تصميم داشبورد تفاعلي لعرض التقدم والمؤشرات الرئيسية.",
      tech: ["React", "Next.js", "Chart.js"],
      results: "تحسين وضوح المتابعة بنسبة 40%.",
      github: "https://github.com/yourname/project1",
      demo: "https://project1.vercel.app"
    },
    {
      title: "Damage Assessment System",
      problem: "صعوبة تصنيف أضرار المباني بعد الكوارث.",
      constraints: "صور قليلة + عدم وجود داتا مصنفة.",
      solution: "بناء نموذج أولي لتصنيف الضرر باستخدام الذكاء الاصطناعي.",
      tech: ["Python", "CNN", "TensorFlow"],
      results: "دقة تصنيف مبدئية 78%.",
      github: "https://github.com/yourname/project2",
      demo: "#"
    }
  ]

  return (
    <section
      id="projects"
      className="px-8 py-20 bg-gradient-to-b from-black to-gray-900 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-blue-500 text-center">
          Featured Case Studies
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-6 shadow-lg hover:border-blue-400 transition"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <div className="space-y-2 text-gray-300">
                <p><span className="text-blue-500">Problem:</span> {project.problem}</p>
                <p><span className="text-blue-500">Constraints:</span> {project.constraints}</p>
                <p><span className="text-blue-500">Solution:</span> {project.solution}</p>
                <p><span className="text-blue-500">Results:</span> {project.results}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="bg-black border border-gray-700 px-3 py-1 rounded-full text-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-blue-700 transition"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-blue-700 transition"
                >
                  <FaExternalLinkAlt /> Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
