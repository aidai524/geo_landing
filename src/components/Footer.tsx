"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScrollAnimation } from "@/components/ui/scroll-animation";

const footerLinks = {
  products: {
    title: "产品",
    links: [
      { name: "定价方案", href: "/pricing" },
      { name: "预约演示", href: "/demo" },
      { name: "更新日志", href: "/changelog" },
      { name: "合作伙伴", href: "/partners" },
    ],
  },
  solutions: {
    title: "解决方案",
    links: [
      { name: "高客单价品牌", href: "/solutions/luxury-brands" },
      { name: "企业服务 / SaaS", href: "/solutions/enterprise-saas" },
      { name: "医疗 / 高合规行业", href: "/solutions/healthcare" },
      { name: "品牌出海", href: "/solutions/global-brands" },
    ],
  },
  resources: {
    title: "资源",
    links: [
      { name: "GEO 方法论文", href: "/resources/methodology" },
      { name: "AI 认知优化", href: "/resources/ai-awareness" },
      { name: "行业报告", href: "/resources/reports" },
      { name: "GEO 入门指南", href: "/resources/getting-started" },
    ],
  },
  blog: {
    title: "博客",
    links: [
      { name: "AI 搜索趋势解读", href: "/blog/ai-search-trends" },
      { name: "品牌认知优化实战", href: "/blog/brand-awareness" },
      { name: "GEO vs SEO 对比", href: "/blog/geo-vs-seo" },
      { name: "案例研究", href: "/blog/case-studies" },
    ],
  },
};

const socialLinks = [
  {
    name: "微信",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.87c-.135-.004-.272-.012-.407-.012zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
      </svg>
    ),
  },
  {
    name: "微博",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zM9.05 17.219c-.384.616-1.208.884-1.829.602-.612-.279-.793-.991-.406-1.593.379-.595 1.176-.861 1.793-.601.622.263.82.972.442 1.592zm1.27-1.627c-.141.237-.449.353-.689.253-.236-.09-.313-.361-.177-.586.138-.227.436-.346.672-.24.239.09.315.36.194.573zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118-.836 1.704-.026 3.591 1.886 4.21 1.983.64 4.318-.341 5.132-2.179.8-1.793-.201-3.642-2.161-4.149zm7.563-1.224c-.346-.105-.578-.164-.405-.641.384-1.046.432-1.868.007-2.338-.801-.885-3.217-.486-5.535.167-.513.144-.672.033-.585-.437.256-1.361.167-2.288-.338-2.725-1.926-1.673-6.758.2-10.784 4.182-4.012 3.981-4.873 8.215-1.92 9.45 2.953 1.233 7.664-.559 10.528-4.009 2.354-2.833 2.528-5.559.032-5.649zM21.211 8.476c-.232-.21-.575-.203-.772.02-.188.213-.18.547.027.76.21.227.547.238.754.018.198-.224.185-.559-.009-.798zm1.541-.497c-.092-.095-.238-.108-.334-.018-.09.087-.098.231-.005.327.09.103.238.119.335.023.094-.089.09-.236-.011-.328l.015-.004zm.168-.171c-.072-.077-.183-.088-.261-.019-.071.065-.081.173-.014.245.068.08.18.094.257.026.073-.064.086-.175.018-.252z"/>
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "#",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ScrollAnimation>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <svg width="32" height="32" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="28" height="28" rx="6" fill="#F97316"/>
                  <path d="M8 10h4v8H8v-8zm8 0h4v8h-4v-8z" fill="white"/>
                </svg>
                <span className="font-semibold text-xl text-white">十橙智能</span>
              </Link>
              <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                让品牌十成可见<br/>
                AI 全域增长科技公司
              </p>
              
              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    title={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
              {/* Products */}
              <div>
                <h3 className="font-semibold text-white mb-4 text-sm tracking-wide">
                  {footerLinks.products.title}
                </h3>
                <ul className="space-y-3">
                  {footerLinks.products.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Solutions */}
              <div>
                <h3 className="font-semibold text-white mb-4 text-sm tracking-wide">
                  {footerLinks.solutions.title}
                </h3>
                <ul className="space-y-3">
                  {footerLinks.solutions.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Resources */}
              <div>
                <h3 className="font-semibold text-white mb-4 text-sm tracking-wide">
                  {footerLinks.resources.title}
                </h3>
                <ul className="space-y-3">
                  {footerLinks.resources.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Blog */}
              <div>
                <h3 className="font-semibold text-white mb-4 text-sm tracking-wide">
                  {footerLinks.blog.title}
                </h3>
                <ul className="space-y-3">
                  {footerLinks.blog.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        href={link.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollAnimation>
      </div>

      {/* Contact Banner */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">联系我们：</span>
              <a href="mailto:contact@shicheng.ai" className="text-[#F97316] hover:underline">
                contact@shicheng.ai
              </a>
              <span className="text-gray-600 mx-2">|</span>
              <span className="text-gray-400">加入我们</span>
              <a href="#" className="text-[#F97316] hover:underline ml-1">
                查看招聘信息 →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <span>© 2026 十橙智能</span>
              <span className="hidden sm:inline">|</span>
              <Link href="/privacy" className="hover:text-white transition-colors">
                隐私政策
              </Link>
              <span className="hidden sm:inline">|</span>
              <Link href="/terms" className="hover:text-white transition-colors">
                服务条款
              </Link>
              <span className="hidden sm:inline">|</span>
              <Link href="/cookies" className="hover:text-white transition-colors">
                Cookie 设置
              </Link>
            </div>
            <div className="text-gray-400">
              南京十橙智能科技有限公司
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
