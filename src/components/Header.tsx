"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = {
  solutions: {
    label: "Solutions",
    items: [
      { title: "For Agencies", desc: "Scale your AI SEO services", href: "#" },
      { title: "For Marketing Teams", desc: "Drive brand visibility in AI", href: "#" },
      { title: "For SEO Teams", desc: "Optimize for AI search engines", href: "#" },
      { title: "For Enterprise", desc: "Enterprise-grade AI visibility", href: "#" },
    ],
  },
  features: {
    label: "Features",
    items: [
      { title: "AI Visibility Tracking", desc: "Monitor your brand across LLMs", href: "#" },
      { title: "Prompt Analytics", desc: "See what prompts mention you", href: "#" },
      { title: "Crawler Logs", desc: "Real-time AI crawler monitoring", href: "#" },
      { title: "Citation Analysis", desc: "Track your content citations", href: "#" },
      { title: "Competitor Tracking", desc: "Compare with competitors", href: "#" },
    ],
  },
  resources: {
    label: "Resources",
    items: [
      { title: "Blog", desc: "Latest AI search insights", href: "#" },
      { title: "Documentation", desc: "Get started guides", href: "#" },
      { title: "Case Studies", desc: "Customer success stories", href: "#" },
      { title: "API Reference", desc: "Developer documentation", href: "#" },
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
        <span className="font-medium">The State of AI Search — March 2026</span>{" "}
        <Link href="#" className="underline hover:no-underline">
          Read the latest data reports →
        </Link>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="28" height="28" rx="6" fill="#1972F5"/>
                <path d="M8 10h4v8H8v-8zm8 0h4v8h-4v-8z" fill="white"/>
              </svg>
              <span className="font-semibold text-xl text-gray-900">promptwatch</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1" ref={dropdownRef}>
              {Object.entries(navItems).map(([key, nav]) => (
                <div key={key} className="relative">
                  <button
                    className={`flex items-center gap-1 px-4 py-2 text-sm transition-colors ${
                      activeDropdown === key ? "text-[#1972F5]" : "text-gray-600 hover:text-gray-900"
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
                                <div className="w-2 h-2 rounded-full bg-[#1972F5]" />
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
                Pricing
              </Link>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="#" className="text-sm text-gray-600 hover:text-gray-900">
                Book a Demo
              </Link>
              <Button className="bg-[#1972F5] hover:bg-[#1565D8] text-white rounded-full px-5 group">
                Start 7-day free trial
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
                      <rect width="28" height="28" rx="6" fill="#1972F5"/>
                      <path d="M8 10h4v8H8v-8zm8 0h4v8h-4v-8z" fill="white"/>
                    </svg>
                    <span className="font-semibold text-xl text-gray-900">promptwatch</span>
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
                    Pricing
                  </Link>
                </nav>

                {/* CTAs */}
                <div className="p-4 border-t border-gray-100 space-y-3">
                  <Button variant="outline" className="w-full rounded-full" onClick={() => setMobileMenuOpen(false)}>
                    Book a Demo
                  </Button>
                  <Button className="w-full bg-[#1972F5] hover:bg-[#1565D8] text-white rounded-full" onClick={() => setMobileMenuOpen(false)}>
                    Start 7-day free trial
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
                  className="block py-2 text-gray-600 hover:text-[#1972F5] transition-colors"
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
