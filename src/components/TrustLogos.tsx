"use client";

import { motion } from "framer-motion";
import { ScrollAnimation } from "@/components/ui/scroll-animation";

const logos = [
  { name: "医疗健康", color: "bg-red-100 text-red-700" },
  { name: "企业服务", color: "bg-blue-100 text-blue-700" },
  { name: "教育招生", color: "bg-green-100 text-green-700" },
  { name: "金融保险", color: "bg-purple-100 text-purple-700" },
  { name: "出海品牌", color: "bg-orange-100 text-orange-700" },
];

const extendedLogos = [
  { name: "SaaS", color: "bg-cyan-100 text-cyan-700" },
  { name: "医美", color: "bg-pink-100 text-pink-700" },
  { name: "电商零售", color: "bg-yellow-100 text-yellow-700" },
  { name: "智能制造", color: "bg-indigo-100 text-indigo-700" },
  { name: "本地生活", color: "bg-teal-100 text-teal-700" },
];

interface TrustLogosProps {
  variant?: "default" | "extended";
}

export function TrustLogos({ variant = "default" }: TrustLogosProps) {
  const displayLogos = variant === "extended" ? [...logos, ...extendedLogos] : logos;

  return (
    <section className="py-12 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation>
          <p className="text-center text-sm text-gray-500 mb-8">
            十橙{variant === "extended" ? "服务覆盖" : "已为"}{variant === "extended" ? "20+ 行业领域" : "200+ 品牌提供 GEO 增长服务"}
          </p>
        </ScrollAnimation>

        <motion.div
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {displayLogos.map((logo, i) => (
            <motion.div
              key={logo.name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.1 }}
              className="transition-all cursor-pointer"
            >
              <div className={`px-4 py-2 rounded-lg font-medium text-sm ${logo.color}`}>
                {logo.name}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
