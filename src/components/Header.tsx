"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = {
  solutions: {
    label: "解决方案",
    items: [
      { title: "高客单价品牌", desc: "提升 AI 可见度与推荐占位", href: "#" },
      { title: "企业服务/SaaS", desc: "AI 认知优化与线索增长", href: "#" },
      { title: "医疗/高合规行业", desc: "权威信源建设与事实校准", href: "#" },
      { title: "出海品牌", desc: "本地化 AI 增长方案", href: "#" },
    ],
  },
  features: {
    label: "核心能力",
    items: [
      { title: "GEO 全链路优化", desc: "从洞察到转化的闭环", href: "#" },
      { title: "10X AI 增长引擎", desc: "四大智能体协同驱动", href: "#" },
      { title: "AI 可见度监控", desc: "六大平台实时监测", href: "#" },
      { title: "品牌认知优化", desc: "管理 AI 对品牌的理解", href: "#" },
      { title: "白帽信源建设", desc: "可持续的数字资产", href: "#" },
    ],
  },
  resources: {
    label: "资源",
    items: [
      { title: "GEO 方法论", desc: "系统化增长策略", href: "#" },
      { title: "行业报告", desc: "AI 搜索趋势洞察", href: "#" },
      { title: "案例研究", desc: "真实增长结果验证", href: "#" },
      { title: "常见问题", desc: "快速了解 GEO", href: "#" },
    ],
  },
};

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Announcement Banner */}
      <div className="bg-[#1a2744] text-white py-2 px-4 text-center text-sm">
        <span className="font-medium">GEO 行业洞察 — 2026</span>{" "}
        <Link href="#" className="underline hover:no-underline">
          阅读最新行业报告 →
        </Link>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="28" height="28" rx="6" fill="#F97316"/>
                <path d="M8 10h4v8H8v-8zm8 0h4v8h-4v-8z" fill="white"/>
              </svg>
              <span className="font-semibold text-xl text-gray-900">十橙智能</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" ref={dropdownRef}>
              {Object.entries(navItems).map(([key, nav]) => (
                <div key={key} className="relative">
                  <button
                    className={`flex items-center gap-1 px-4 py-2 text-sm transition-colors ${
                      activeDropdown === key ? "text-[#F97316]" : "text-gray-600 hover:text-gray-900"
                    }`}
                    onClick={() => setActiveDropdown(activeDropdown === key ? null : key)}
                  >
                    {nav.label}
                    <motion.span
                      animate={{ rotate: activeDropdown === key ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={16} />
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {activeDropdown === key && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                      >
                        <div className="p-2">
                          {nav.items.map((item, i) => (
                            <Link
                              key={i}
                              href={item.href}
                              className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                              onClick={() => setActiveDropdown(null)}
                            >
                              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                                <div className="w-2 h-2 rounded-full bg-[#F97316]" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-900 text-sm">{item.title}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <Link href="#" className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900">
                关于我们
              </Link>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="#" className="text-sm text-gray-600 hover:text-gray-900">
                预约咨询
              </Link>
              <Button className="bg-[#F97316] hover:bg-orange-600 text-white rounded-full px-5 group">
                获取 AI 可见度快检
                <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Slide-out panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm bg-white z-50 md:hidden shadow-2xl"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                  <Link href="/" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="28" height="28" rx="6" fill="#F97316"/>
                      <path d="M8 10h4v8H8v-8zm8 0h4v8h-4v-8z" fill="white"/>
                    </svg>
                    <span className="font-semibold text-xl text-gray-900">十橙智能</span>
                  </Link>
                  <button
                    className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto p-4">
                  {Object.entries(navItems).map(([key, nav]) => (
                    <MobileNavSection key={key} nav={nav} onClose={() => setMobileMenuOpen(false)} />
                  ))}
                  <Link
                    href="#"
                    className="block py-3 text-gray-900 font-medium border-b border-gray-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    关于我们
                  </Link>
                </nav>

                {/* CTAs */}
                <div className="p-4 border-t border-gray-100 space-y-3">
                  <Button variant="outline" className="w-full rounded-full" onClick={() => setMobileMenuOpen(false)}>
                    预约咨询
                  </Button>
                  <Button className="w-full bg-[#F97316] hover:bg-orange-600 text-white rounded-full" onClick={() => setMobileMenuOpen(false)}>
                    获取 AI 可见度快检
                    <ArrowRight size={16} className="ml-1" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function MobileNavSection({ nav, onClose }: { nav: typeof navItems.solutions; onClose: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-100">
      <button
        className="flex items-center justify-between w-full py-3 text-gray-900 font-medium"
        onClick={() => setIsOpen(!isOpen)}
      >
        {nav.label}
        <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={20} />
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-3 pl-4 space-y-2">
              {nav.items.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="block py-2 text-gray-600 hover:text-[#F97316] transition-colors"
                  onClick={onClose}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
