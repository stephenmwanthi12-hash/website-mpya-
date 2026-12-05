import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-24 bg-gradient-to-b from-emerald-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Our Story
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Roots in tradition, focused on your wellness journey.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] bg-emerald-100 rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://i.pinimg.com/1200x/33/b9/47/33b947e7d1b0e565e7a29470dbfbf303.jpg"
                alt="Herbal Apothecary Gallery"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  // Fallback if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const fallback = target.nextElementSibling as HTMLElement;
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              {/* Fallback if image fails to load */}
              <div className="hidden w-full h-full flex-col items-center justify-center">
                <div className="w-24 h-24 bg-emerald-300 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-12 h-12 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 20v-6M12 4v6m8 12H4M4 4h16v16H4z"
                    />
                  </svg>
                </div>
                <p className="text-slate-600">Herbal Apothecary Gallery</p>
              </div>
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-800">
              Heritage Meets Modern Wellness
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Founded in the Pacific Northwest, Herbal Glow Apothecary was born from a deep respect
              for traditional herbal medicine and a commitment to sustainability. We source our
              herbs from small farms and wildcrafted locations where possible, ensuring purity and
              potency in every jar.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Our founder, a lifelong student of herbal medicine, spent years studying under
              traditional healers and mastering the ancient art of plant-based healing. Today,
              we share that knowledge through carefully formulated blends designed for modern
              lifestyles.
            </p>

            <div className="relative rounded-lg shadow-md overflow-hidden">
              {/* Background image behind the words */}
              <img
                src="https://i.pinimg.com/1200x/4b/28/1a/4b281a99a445198ea1f4456ff2838b25.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  // Hide broken image so the overlay backdrop still looks clean
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                }}
              />
              {/* Light overlay so text remains readable */}
              <div className="absolute inset-0 bg-white/75" />

              {/* Content */}
              <div className="relative z-10 p-6">
                <h4 className="font-semibold text-emerald-700 mb-3">Our Values</h4>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span>Pure, sustainably-sourced herbs</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span>Traditional wisdom, modern convenience</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span>Eco-friendly packaging and practices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span>Transparent sourcing and testing</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}