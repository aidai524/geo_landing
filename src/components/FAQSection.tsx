"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const faqs = [
  {
    question: "GEO 和 SEO 有什么区别？",
    answer: "SEO 的目标是提升网页在搜索结果中的排名，核心竞争对象是链接位置。GEO 的目标是让品牌成为 AI 回答的一部分，核心竞争对象是模型对品牌事实、价值与推荐权重的理解。前者争的是入口，后者争的是答案。",
  },
  {
    question: "GEO 适合哪些企业？",
    answer: "尤其适合高客单价、长决策周期、依赖品牌信任与专业背书的企业，也适合正在寻找新增量、传统投放边际收益下降、或在 AI 场景中存在认知偏差的品牌。",
  },
  {
    question: "多久能看到效果？",
    answer: "不同项目周期不同。通常品牌事实校准、认知纠偏、重点问题占位会先出现变化，而更完整的推荐权重提升与线索转化改善需要持续优化与监控。",
  },
  {
    question: "十橙和普通内容投放公司有什么不同？",
    answer: "十橙不是单纯做内容铺量，也不是以低质语料堆砌换短期曝光。十橙通过 10X AI、品牌资产治理、信源建设与全链路监控，帮助品牌建立可持续的 AI 认知优势。",
  },
  {
    question: "如何衡量项目结果？",
    answer: "可通过 AI 可见率、品牌提及率、推荐位次、答案占有率、线索质量、决策周期与品牌认知健康度等指标进行综合衡量。",
  },
  {
    question: "你们如何避免平台风控？",
    answer: "十橙坚持白帽策略，反对低质内容堆砌与数据投毒，强调权威事实、可信信源、结构化内容与长期资产建设，确保品牌在 AI 系统中的长期权重。",
  },
];

export function FAQSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Left Column */}
          <ScrollAnimation direction="left">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              常见问题
            </h2>
            <p className="text-gray-600 mb-6">
              了解 GEO 与十橙服务方式，判断是否适合你的品牌。
            </p>
            <p className="text-gray-600">
              需要更多帮助？{" "}
              <Link href="#" className="text-[#F97316] hover:underline font-medium">
                联系顾问咨询
              </Link>
            </p>
          </ScrollAnimation>

          {/* Right Column - FAQ Accordion */}
          <div className="md:col-span-2">
            <StaggerContainer staggerDelay={0.1}>
              <Accordion type="single" collapsible defaultValue="item-0" className="space-y-4">
                {faqs.map((faq, index) => (
                  <StaggerItem key={index}>
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                    >
                      <AccordionItem
                        value={`item-${index}`}
                        className="border border-gray-200 rounded-xl px-6 data-[state=open]:bg-gray-50 hover:border-gray-300 transition-colors"
                      >
                        <AccordionTrigger className="text-left font-medium hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 pb-4">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    </motion.div>
                  </StaggerItem>
                ))}
              </Accordion>
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
