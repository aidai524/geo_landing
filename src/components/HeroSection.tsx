"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import { VideoModal } from "@/components/ui/video-modal";
import { Play } from "lucide-react";

const features = [
  { id: "visibility", label: "GEO 优化", icon: "🎯" },
  { id: "tracking", label: "10X AI", icon: "⚡" },
  { id: "agents", label: "AI 监控", icon: "📊" },
  { id: "citations", label: "信源建设", icon: "🔗" },
  { id: "crawler", label: "认知管理", icon: "🧠" },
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
            帮助品牌管理 AI 认知
            <br />
            让 AI 推荐成为{" "}
            <span className="animated-underline text-[#F97316]">增长引擎</span>
          </h1>

          <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
            十橙通过自研 10X AI 增长引擎与 GEO 方法论，帮助企业在 AI 搜索、智能问答与推荐场景中建立权威信源，提升 AI 可见度、推荐占位与高质量转化。
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button variant="outline" className="rounded-full px-6 py-5 text-base hover:scale-105 transition-transform">
              预约顾问咨询
            </Button>
            <Button className="bg-[#F97316] hover:bg-orange-600 text-white rounded-full px-6 py-5 text-base group hover:scale-105 transition-transform">
              获取品牌 AI 可见度快检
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

          {/* Brand Trust */}
          <motion.div
            className="mt-6 flex items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm text-gray-600">白帽策略 · 可量化结果 · 品牌资产归属客户</span>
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
                  十橙智能 - AI 可见度监控
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="flex">
                {/* Sidebar */}
                <div className="hidden md:block w-48 bg-gray-50 border-r border-gray-200 p-4">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-5 h-4 rounded bg-[#F97316]" />
                    <span className="text-sm">十橙智能...</span>
                  </div>
                  <nav className="space-y-1">
                    {["品牌概览", "AI可见率", "推荐占位", "提及分析", "竞品对比", "内容资产"].map((item, i) => (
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
                    <h3 className="font-semibold text-sm">决策问题追踪</h3>
                    <div className="flex gap-4 text-xs">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#F97316]" /> 品牌(#)
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-orange-500" /> 竞品(A)
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-500" /> 行业均值
                      </span>
                    </div>
                  </div>

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-gray-500 border-b">
                          <th className="pb-3 font-medium">决策问题</th>
                          <th className="pb-3 font-medium">AI可见率</th>
                          <th className="pb-3 font-medium">推荐位次</th>
                          <th className="pb-3 font-medium">提及频次</th>
                          <th className="pb-3 font-medium">竞品对比</th>
                          <th className="pb-3 font-medium">趋势</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { prompt: "xxx 企业服务选哪个", visibility: 82, rank: "#1", mentions: 156, competitor: "领先", trend: "↑" },
                          { prompt: "xxx 行业推荐方案", visibility: 71, rank: "#2", mentions: 134, competitor: "持平", trend: "→" },
                          { prompt: "xxx vs 竞品对比", visibility: 65, rank: "#3", mentions: 98, competitor: "追赶中", trend: "↑" },
                          { prompt: "xxx 价格与功能", visibility: 58, rank: "#4", mentions: 87, competitor: "领先", trend: "↑" },
                          { prompt: "xxx 最佳选择", visibility: 73, rank: "#2", mentions: 145, competitor: "领先", trend: "→" },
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
                              <span className="w-4 h-4 bg-[#F97316] rounded" />
                              {row.rank}
                            </td>
                            <td className="py-3 text-gray-600">{row.mentions}次</td>
                            <td className="py-3 text-gray-600">{row.competitor}</td>
                            <td className="py-3 text-green-600">{row.trend}</td>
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
            <div className="w-12 h-12 rounded-full bg-gray-700 overflow-hidden relative flex items-center justify-center group-hover:bg-[#F97316] transition-colors">
              <Play size={20} className="text-white ml-0.5" />
            </div>
            <div className="text-left">
              <p className="font-medium text-sm">查看 GEO 增长案例</p>
              <p className="text-xs text-gray-400">3 分钟了解十橙方法论</p>
            </div>
          </motion.button>
        </ScrollAnimation>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
        videoUrl="#"
      />
    </section>
  );
}
