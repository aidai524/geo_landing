"use client";

import { motion } from "framer-motion";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

export function DataStats() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Header */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            品牌竞争，正在从{" "}
            <span className="line-through text-gray-400">争入口</span>
            {" 转向 "}
            <span className="animated-underline text-[#F97316]">争答案</span>
          </h2>
          <p className="text-lg text-gray-600">
            AI 已成为用户决策的第一轮筛选。不主动管理 AI 认知，品牌会在高意向决策前被排除。十橙通过 GEO 方法论与 10X AI 增长引擎，帮助品牌建立可持续的 AI 认知优势。
          </p>
        </ScrollAnimation>

        {/* Data Metrics */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6" staggerDelay={0.15}>
          {[
            { icon: "📈", title: "AI 可见率提升", value: "平均提升 65%" },
            { icon: "🎯", title: "推荐占位前移", value: "核心问题 TOP3" },
            { icon: "🔗", title: "信源覆盖率", value: "六大平台覆盖" },
            { icon: "⚡", title: "优化见效周期", value: "首批结果 4-8 周" },
          ].map((metric) => (
            <StaggerItem key={metric.title}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-3">{metric.icon}</div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1">{metric.title}</h3>
                <p className="text-[#F97316] font-bold">{metric.value}</p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
