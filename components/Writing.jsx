"use client"
import { motion } from "framer-motion"

export default function Writing() {
  const articles = [
    {
      title: "Why Engineers Must Learn Data",
      desc: "كيف التحول الرقمي غيّر دور المهندس التقليدي.",
    },
    {
      title: "From Projects to Systems",
      desc: "ليش التفكير السيستيمي أهم من تنفيذ المهام.",
    },
    {
      title: "AI in Civil Engineering",
      desc: "أمثلة واقعية لاستخدام الذكاء الاصطناعي في البنية التحتية.",
    }
  ]

  return (
    <section
      id="writing"
      className="px-8 py-20 bg-gradient-to-b from-black to-gray-900 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-pink-400 text-center">
          Writing & Notes
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-900 border border-gray-700 p-6 rounded-2xl shadow-lg hover:border-pink-400 hover:-translate-y-1 transition"
            >
              <h3 className="font-semibold text-lg mb-2">
                {a.title}
              </h3>
              <p className="text-sm text-gray-400">
                {a.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
