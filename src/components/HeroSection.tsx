"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import { VideoModal } from "@/components/ui/video-modal";
import { Play } from "lucide-react";

const features = [
  { id: "visibility", label: "AI Visibility", icon: "👁️" },
  { id: "tracking", label: "Prompt Tracking", icon: "📊" },
  { id: "agents", label: "AI Agents", icon: "🤖" },
  { id: "citations", label: "Citations Analysis", icon: "📈" },
  { id: "crawler", label: "Crawler Logs", icon: "🔍" },
];

export function HeroSection() {
  const [activeFeature, setActiveFeature] = useState("visibility");
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #e5e7eb 1px, transparent 1px),
                           linear-gradient(to bottom, #e5e7eb 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Hero Content */}
        <ScrollAnimation direction="up" className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Make{" "}
            <span className="inline-flex items-center gap-2">
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="text-[#1972F5]"
              >
                ✦
              </motion.span>
            </span>{" "}
            AI Search your next revenue{" "}
            <span className="animated-underline text-[#1972F5]">channel</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            Track and optimize visibility in ChatGPT, Gemini and other AI
            Search engines to drive traffic to your website that converts.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="outline" className="rounded-full px-6 py-5 text-base hover:scale-105 transition-transform">
              Book a Demo
            </Button>
            <Button className="bg-[#1972F5] hover:bg-[#1565D8] text-white rounded-full px-6 py-5 text-base group hover:scale-105 transition-transform">
              Start a 7-day free trial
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
          </div>

          {/* G2 Rating */}
          <motion.div
            className="mt-6 flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Image
              src="https://ext.same-assets.com/1601663821/4114934821.svg"
              alt="G2"
              width={24}
              height={24}
            />
            <div className="flex text-yellow-400">
              {"★★★★★".split("").map((star, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  {star}
                </motion.span>
              ))}
            </div>
            <span className="text-sm text-gray-500">4.7/5 stars on G2</span>
          </motion.div>
        </ScrollAnimation>

        {/* Feature Tabs */}
        <ScrollAnimation delay={0.2} className="mt-12">
          <StaggerContainer className="flex flex-wrap justify-center gap-2">
            {features.map((feature) => (
              <StaggerItem key={feature.id}>
                <motion.button
                  onClick={() => setActiveFeature(feature.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all ${
                    activeFeature === feature.id
                      ? "bg-gray-900 text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:shadow-md"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>{feature.icon}</span>
                  {feature.label}
                </motion.button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </ScrollAnimation>

        {/* Dashboard Preview */}
        <ScrollAnimation delay={0.3} className="mt-8 relative">
          <motion.div
            className="artistic-bg rounded-2xl p-4 md:p-8"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300">
              {/* Browser Chrome */}
              <div className="bg-gray-100 px-4 py-3 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400 hover:bg-red-500 transition-colors cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-500 transition-colors cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-green-400 hover:bg-green-500 transition-colors cursor-pointer" />
                </div>
                <div className="flex-1 text-center text-sm text-gray-500">
                  Promptwatch - Prompts
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="flex">
                {/* Sidebar */}
                <div className="hidden md:block w-48 bg-gray-50 border-r border-gray-200 p-4">
                  <div className="flex items-center gap-2 mb-6">
                    <Image
                      src="https://ext.same-assets.com/1601663821/784278577.png"
                      alt="US Flag"
                      width={20}
                      height={15}
                    />
                    <span className="text-sm">United...</span>
                  </div>
                  <nav className="space-y-1">
                    {["Visibility", "Prompts", "Content", "Crawlers", "Citations", "Analytics"].map((item, i) => (
                      <motion.div
                        key={item}
                        className={`px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors ${
                          i === 1 ? "bg-white shadow-sm font-medium" : "text-gray-600 hover:bg-white hover:shadow-sm"
                        }`}
                        whileHover={{ x: 4 }}
                      >
                        {item}
                      </motion.div>
                    ))}
                  </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1 p-4 md:p-6">
                  {/* Legend */}
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-sm">PROMPT TYPES</h3>
                    <div className="flex gap-4 text-xs">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-green-500" /> Organic
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-orange-500" /> Competitor comparison
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-500" /> Brand specific
                      </span>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-gray-500 border-b">
                          <th className="pb-3 font-medium">PROMPT</th>
                          <th className="pb-3 font-medium">VISIBILITY</th>
                          <th className="pb-3 font-medium">TOP COMPETITOR</th>
                          <th className="pb-3 font-medium">EST. VOLUME</th>
                          <th className="pb-3 font-medium">DIFFICULTY</th>
                          <th className="pb-3 font-medium">MENTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { prompt: "zoho vs salesforce", visibility: 79, competitor: "Salesforce", volume: 4, diff: 3, mentions: 578 },
                          { prompt: "crm integration with gmail", visibility: 65, competitor: "Salesforce", volume: 2, diff: 2, mentions: 356 },
                          { prompt: "best sales pipeline software", visibility: 72, competitor: "Pipedrive", volume: 4, diff: 4, mentions: 534 },
                          { prompt: "best b2b crm", visibility: 59, competitor: "Salesforce", volume: 4, diff: 4, mentions: 567 },
                          { prompt: "crm for real estate agents", visibility: 81, competitor: "Salesforce", volume: 3, diff: 3, mentions: 412 },
                        ].map((row, i) => (
                          <motion.tr
                            key={i}
                            className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors cursor-pointer"
                            whileHover={{ backgroundColor: "rgba(25, 114, 245, 0.05)" }}
                          >
                            <td className="py-3 text-gray-900">{row.prompt}</td>
                            <td className="py-3">
                              <span className="text-orange-500">↻</span> {row.visibility}%
                            </td>
                            <td className="py-3 flex items-center gap-2">
                              <span className="w-4 h-4 bg-green-500 rounded" />
                              {row.competitor}
                            </td>
                            <td className="py-3">
                              <div className="flex gap-0.5">
                                {Array(4).fill(0).map((_, j) => (
                                  <div key={j} className={`w-1 h-4 rounded-sm ${j < row.volume ? "bg-blue-500" : "bg-gray-200"}`} />
                                ))}
                              </div>
                            </td>
                            <td className="py-3">
                              <div className="flex gap-0.5">
                                {Array(4).fill(0).map((_, j) => (
                                  <div key={j} className={`w-1 h-4 rounded-sm ${j < row.diff ? "bg-orange-500" : "bg-gray-200"}`} />
                                ))}
                              </div>
                            </td>
                            <td className="py-3 text-gray-600">{row.mentions}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Video CTA overlay */}
          <motion.button
            onClick={() => setVideoOpen(true)}
            className="absolute bottom-8 right-8 bg-gray-900 text-white rounded-xl p-4 flex items-center gap-3 shadow-lg hover:shadow-xl transition-shadow group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-12 h-12 rounded-full bg-gray-700 overflow-hidden relative flex items-center justify-center group-hover:bg-[#1972F5] transition-colors">
              <Play size={20} className="text-white ml-0.5" />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">See Promptwatch in action</p>
              <p className="text-xs text-gray-400">Watch a 1-minute demo</p>
            </div>
          </motion.button>
        </ScrollAnimation>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ"
      />
    </section>
  );
}
