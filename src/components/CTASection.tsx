"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ScrollAnimation } from "@/components/ui/scroll-animation";

const floatingIcons = [
  { icon: "✦", color: "blue", position: "top-16 left-[15%]", delay: 0 },
  { icon: "🌐", color: "gray", position: "top-20 right-[20%]", delay: 0.5 },
  { icon: "⚡", color: "green", position: "top-1/2 left-[10%]", delay: 1 },
  { icon: "✓", color: "purple", position: "top-1/3 right-[10%]", delay: 1.5 },
  { icon: "☀️", color: "yellow", position: "bottom-24 left-[20%]", delay: 2 },
  { icon: "🎯", color: "orange", position: "bottom-16 right-[15%]", delay: 0.7 },
];

export function CTASection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingIcons.map((item, i) => (
          <motion.div
            key={i}
            className={`absolute ${item.position} w-10 h-10 bg-${item.color}-100 rounded-lg flex items-center justify-center`}
            animate={{
              y: [0, -15, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut",
            }}
          >
            <span className={`text-${item.color}-500`}>{item.icon}</span>
          </motion.div>
        ))}

        {/* Extra decorations */}
        <motion.div
          className="absolute top-1/4 left-[5%] w-2 h-2 bg-gray-200 rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-2/3 right-[5%] w-3 h-3 bg-gray-200 rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute bottom-1/3 left-[8%] w-2 h-2 bg-gray-300 rounded-full"
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, delay: 2 }}
        />
      </div>

      <ScrollAnimation className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.h2
          className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Get traffic that converts from{" "}
          <span className="animated-underline text-[#1972F5]">AI search</span>
        </motion.h2>
        <motion.p
          className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Track and optimize visibility in ChatGPT, Gemini and other AI
          Search engines to drive traffic to your website that converts.
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button variant="outline" className="rounded-full px-6 py-5 text-base">
              Book a demo
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-[#1972F5] hover:bg-[#1565D8] text-white rounded-full px-6 py-5 text-base group">
              Get Started
              <motion.svg
                className="ml-2 w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </motion.svg>
            </Button>
          </motion.div>
        </motion.div>
      </ScrollAnimation>
    </section>
  );
}
