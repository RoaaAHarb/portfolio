"use client"
import { motion } from "framer-motion"

export default function Research() {
  return (
    <section
      id="research"
      className="px-8 py-20 bg-gradient-to-b from-gray-900 to-black text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <h2 className="text-4xl font-bold mb-12 text-blue-500 text-center">
          Research
        </h2>

        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-semibold mb-4">
            Smart Damage Classification for Post-Disaster Buildings
          </h3>

          <p className="text-gray-300 leading-relaxed mb-4">
            This research focuses on developing a framework to classify building
            damage using AI and computer vision to support decision-making in
            reconstruction processes.
          </p>

          <p className="text-gray-300 mb-3">
            <span className="text-blue-500 font-semibold">
              Methodology:
            </span>{" "}
            Data collection from real-world images, preprocessing, CNN-based
            model training, and validation using engineering standards.
          </p>

          <div className="mt-4">
            <p className="text-blue-500 font-semibold mb-2">
              Framework:
            </p>
            <ul className="list-decimal ml-6 space-y-1 text-gray-300">
              <li>Image Collection</li>
              <li>Damage Labeling</li>
              <li>Model Training</li>
              <li>Evaluation</li>
              <li>Decision Support</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
