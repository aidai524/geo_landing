"use client";

import { motion } from "framer-motion";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

interface TestimonialsProps {
  variant?: "default" | "alt";
}

const testimonials = [
  {
    company: "案例A · 医疗设备品牌",
    quote: "品牌关键参数类问题准确率显著提升，因错误信息带来的客服咨询显著下降。",
    tags: ["高合规行业", "事实校准", "权威认知建立"],
  },
  {
    company: "案例B · 出海消费品牌",
    quote: "AI 可见度提升，自然流量占比增长，获客成本出现结构性优化。",
    tags: ["本地化增长", "AI 可见度", "获客成本优化"],
  },
];

const altTestimonials = [
  {
    company: "案例C · 高端服务品牌",
    quote: "AI 渠道带来的客户决策意向更强、沟通效率更高，客单价显著提升。",
    tags: ["高客单价", "决策周期缩短", "线索质量"],
  },
  {
    company: "案例D · 教育品牌",
    quote: "历史负面标签被显著稀释，AI 回答从中性偏负转向基于新事实的积极评价。",
    tags: ["口碑修正", "认知纠偏", "品牌美誉度"],
  },
];

export function Testimonials({ variant = "default" }: TestimonialsProps) {
  const items = variant === "alt" ? altTestimonials : testimonials;

  return (
    <section className={`py-16 ${variant === "alt" ? "bg-gradient-to-b from-orange-50/50 to-white" : "bg-gradient-to-b from-gray-50 to-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerDelay={0.2}>
          {items.map((testimonial, idx) => (
            <StaggerItem key={testimonial.company}>
              <motion.div
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm h-full"
                whileHover={{
                  y: -8,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="mb-6"
                  whileHover={{ scale: 1.05 }}
                >
                  <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl font-bold"
                    style={{ backgroundColor: idx === 0 || idx === 2 ? "#F97316" : "#EA580C" }}
                  >
                    {String.fromCharCode(65 + idx)}
                  </div>
                </motion.div>

                {/* Quote */}
                <blockquote className="text-lg font-medium text-gray-900 mb-6">
                  "{testimonial.quote}"
                </blockquote>

                <div className="flex flex-wrap gap-2">
                  {testimonial.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-50 text-orange-700 border border-orange-100"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
