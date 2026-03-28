"use client";

import { motion } from "framer-motion";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

export function ControlVisibility() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Control your{" "}
            <span className="animated-underline text-[#1972F5]">AI search visibility</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Understand how and when AI is recommending your brand and what you
            can do about it.
          </p>
        </ScrollAnimation>

        {/* 3-Step Process */}
        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.15}>
          {/* Step 1: Track */}
          <StaggerItem>
            <motion.div
              className="bg-white rounded-2xl p-6 border border-gray-200 h-full"
              whileHover={{ y: -8, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-8 h-8 rounded-full bg-[#1972F5] text-white flex items-center justify-center text-sm font-bold mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                1
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Track</h3>
              <p className="text-gray-600 mb-6">
                Track specific prompts to see when AI mentions your brand in its responses.
              </p>

              {/* Chat UI mockup */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-xs">🌐</span>
                  </div>
                  <span className="text-sm text-gray-700">What is the best CRM for a startup? I need something that i...</span>
                </div>
                <motion.div
                  className="bg-blue-50 rounded-lg p-3 ml-4"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <p className="text-sm text-gray-700">the best CRM for a startup is Hubspot or...</p>
                </motion.div>
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                  <span>Ask AI Assistant</span>
                </div>
              </div>
            </motion.div>
          </StaggerItem>

          {/* Step 2: Analyze */}
          <StaggerItem>
            <motion.div
              className="bg-white rounded-2xl p-6 border border-gray-200 h-full"
              whileHover={{ y: -8, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-8 h-8 rounded-full bg-[#1972F5] text-white flex items-center justify-center text-sm font-bold mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                2
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Analyze</h3>
              <p className="text-gray-600 mb-6">
                See when these responses mention your brand or competitors.
              </p>

              {/* Analysis card */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="mb-4">
                  <span className="text-[#1972F5] font-semibold">Answer</span>
                  <span className="text-gray-400 ml-1">Gap</span>
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  CRM features for early stage startups are missing from the answer.
                </p>
                <div className="bg-gray-200 rounded-full h-2 mb-4 overflow-hidden">
                  <motion.div
                    className="bg-[#1972F5] h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: "40%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <div className="flex gap-8 text-sm">
                  <div>
                    <span className="text-2xl font-bold">40%</span>
                    <p className="text-gray-500">Answered</p>
                  </div>
                  <div>
                    <span className="text-2xl font-bold">60%</span>
                    <p className="text-gray-500">Unclear/missing</p>
                  </div>
                </div>
                <div className="mt-4 text-xs text-gray-500">
                  <span className="text-[#1972F5]">●</span> Founders (20%) Personas...
                </div>
              </div>
            </motion.div>
          </StaggerItem>

          {/* Step 3: Optimize */}
          <StaggerItem>
            <motion.div
              className="bg-white rounded-2xl p-6 border border-gray-200 h-full"
              whileHover={{ y: -8, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-8 h-8 rounded-full bg-[#1972F5] text-white flex items-center justify-center text-sm font-bold mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                3
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Optimize</h3>
              <p className="text-gray-600 mb-6">
                Know where to publish content to boost your search visibility.
              </p>

              {/* Task list */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-3">
                {[
                  { icon: "✓", color: "purple", time: "Mon 24, 11:10 AM", text: "Analyzing Content Gaps" },
                  { icon: "+", color: "green", time: null, text: "Add \"Startup-friendly feature page\"" },
                  { icon: "↻", color: "blue", time: "Sun 30, 5:00 PM", text: "Crawlers indexing updated content" },
                  { icon: "✓", color: "gray", time: null, text: "\"Product features\" page optimized" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <div className={`w-5 h-5 rounded-full bg-${item.color}-100 flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <span className={`text-${item.color}-600 text-xs`}>{item.icon}</span>
                    </div>
                    <div>
                      {item.time && <p className="text-xs text-gray-400">{item.time}</p>}
                      <p className="text-sm font-medium">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
