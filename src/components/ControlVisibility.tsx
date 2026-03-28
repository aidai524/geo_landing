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
            一套面向{" "}
            <span className="animated-underline text-[#F97316]">AI 时代</span>{" "}
            的品牌认知增长方案
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            十橙不是只做内容分发，也不是单点 SEO 外包，而是通过 10X AI
            与全链路 GEO
            交付体系，帮助品牌建立 AI 时代的数字心智。
          </p>
        </ScrollAnimation>

        {/* 3-Step Process */}
        <StaggerContainer className="grid md:grid-cols-3 gap-8" staggerDelay={0.15}>
          {/* Step 1: 事实校准 */}
          <StaggerItem>
            <motion.div
              className="bg-white rounded-2xl p-6 border border-gray-200 h-full"
              whileHover={{ y: -8, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-8 h-8 rounded-full bg-[#F97316] text-white flex items-center justify-center text-sm font-bold mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                1
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">事实校准</h3>
              <p className="text-gray-600 mb-6">
                清洗冲突信源，结构化注入权威数据，确保品牌关键信息在 AI
                回答中被准确引用。
              </p>

              {/* Chat UI mockup */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                    <span className="text-xs">👤</span>
                  </div>
                  <span className="text-sm text-gray-700">xxx 产品功能参数和价格是多少？</span>
                </div>
                <motion.div
                  className="bg-green-50 rounded-lg p-3 ml-4"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <p className="text-sm text-gray-700">✓ 根据权威信源，xxx 产品核心功能包括...</p>
                </motion.div>
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                  <span>AI 基于优化后信源回答</span>
                </div>
              </div>
            </motion.div>
          </StaggerItem>

          {/* Step 2: 全域占位 */}
          <StaggerItem>
            <motion.div
              className="bg-white rounded-2xl p-6 border border-gray-200 h-full"
              whileHover={{ y: -8, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-8 h-8 rounded-full bg-[#F97316] text-white flex items-center justify-center text-sm font-bold mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                2
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">全域占位</h3>
              <p className="text-gray-600 mb-6">
                围绕核心决策问题搭建结构化问答矩阵，在主流 AI
                平台中建立品牌权威认知。
              </p>

              {/* Platform list */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">✓ ChatGPT 推荐位</span>
                  <span className="text-sm font-semibold text-[#F97316]">#2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">✓ Gemini 可见率</span>
                  <span className="text-sm font-semibold text-[#F97316]">78%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">✓ Claude 提及频次</span>
                  <span className="text-sm font-semibold text-[#F97316]">提升</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">✓ DeepSeek 认知覆盖</span>
                  <span className="text-sm font-semibold text-[#F97316]">已建立</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2 mt-4 overflow-hidden">
                  <motion.div
                    className="bg-[#F97316] h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: "65%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                </div>
                <p className="text-xs text-gray-500 text-center">整体覆盖率 65%</p>
              </div>
            </motion.div>
          </StaggerItem>

          {/* Step 3: 持续增长 */}
          <StaggerItem>
            <motion.div
              className="bg-white rounded-2xl p-6 border border-gray-200 h-full"
              whileHover={{ y: -8, boxShadow: "0 20px 40px -20px rgba(0,0,0,0.15)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-8 h-8 rounded-full bg-[#F97316] text-white flex items-center justify-center text-sm font-bold mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                3
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">持续增长</h3>
              <p className="text-gray-600 mb-6">
                围绕 AI
                答案占有率、品牌认知健康度等指标，建立持续监测与增量迭代机制。
              </p>

              {/* Metrics dashboard */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-2">
                    <p className="text-xs text-gray-500">AI 可见率</p>
                    <p className="text-lg font-bold text-[#F97316]">↑ 65%</p>
                  </div>
                  <div className="text-center p-2">
                    <p className="text-xs text-gray-500">推荐位次</p>
                    <p className="text-lg font-bold text-[#F97316]">TOP 3</p>
                  </div>
                  <div className="text-center p-2">
                    <p className="text-xs text-gray-500">提及频次</p>
                    <p className="text-lg font-bold text-[#F97316]">+156次</p>
                  </div>
                  <div className="text-center p-2">
                    <p className="text-xs text-gray-500">线索质量</p>
                    <p className="text-lg font-bold text-[#F97316]">优于传统搜索</p>
                  </div>
                </div>
                <div className="space-y-2 mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-600">品牌认知健康度监测中</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-600">信源质量持续优化</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-green-500">✓</span>
                    <span className="text-gray-600">每周数据报告已开启</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
