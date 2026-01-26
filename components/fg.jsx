"use client"
import { motion } from "framer-motion"

export default function Experience() {
  const experiences = [
    {
      company: "ABC Engineering",
      role: "Civil Engineer / Project Coordinator",
      period: "2021 - 2023",
      achievements: [
        "إدارة ومتابعة 5 مشاريع إنشائية بقيمة إجمالية 2M$",
        "تقليل مدة التنفيذ بنسبة 15% عبر تحسين الجدولة",
        "بناء نظام تتبع تقارير باستخدام Excel وPower BI",
      ]
    },
    {
      company: "Tech Solutions",
      role: "Data & Systems Analyst",
      period: "2023 - Present",
      achievements: [
        "تحليل بيانات تشغيلية لأكثر من 50,000 سجل",
        "أتمتة تقارير شهرية وفّرت 10 ساعات عمل أسبوعياً",
        "بناء Dashboards تفاعلية للإدارة العليا",
      ]
    }
  ]

  return (
    <section
      id="experience"
      className="px-8 py-20 bg-gradient-to-b from-gray-900 to-black text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-blue-500 text-center">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:border-blue-400 transition"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-2">
                <h3 className="text-xl font-semibold">
                  {exp.role}
                </h3>
                <span className="text-sm text-gray-400">
                  {exp.period}
                </span>
              </div>

              <p className="text-blue-500 mb-3">
                {exp.company}
              </p>

              <ul className="list-disc ml-5 space-y-1 text-gray-300">
                {exp.achievements.map((ach, j) => (
                  <li key={j}>{ach}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
