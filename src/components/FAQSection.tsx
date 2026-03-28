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
    question: "What is Promptwatch?",
    answer: "Promptwatch helps marketers track & improve their brand visibility in AI responses to drive more high-intent traffic to their website.",
  },
  {
    question: "How do I get started with Promptwatch?",
    answer: "Getting started is easy! Sign up for a free 7-day trial, connect your domain, and start tracking your AI search visibility immediately. Our onboarding team will help you set up your first tracking campaigns.",
  },
  {
    question: "How does Promptwatch collect data?",
    answer: "Promptwatch collects data by monitoring AI search engines like ChatGPT, Gemini, Perplexity, and Claude in real-time. We track when and how these platforms mention your brand, products, and competitors.",
  },
  {
    question: "Which LLMs does Promptwatch monitor?",
    answer: "We monitor all major AI platforms including ChatGPT (OpenAI), Google Gemini, Perplexity, Claude (Anthropic), Microsoft Copilot, Grok, and AI Overviews. We continuously add new platforms as they emerge.",
  },
  {
    question: "How does Promptwatch help brands get revenue from AI Search?",
    answer: "By tracking your visibility in AI responses, identifying content gaps, and providing actionable insights, Promptwatch helps you optimize your content to be recommended by AI search engines, driving high-intent traffic to your website.",
  },
  {
    question: "Is Promptwatch suitable for agencies?",
    answer: "Absolutely! We have dedicated agency plans that allow you to manage multiple client accounts, generate white-label reports, and scale your AI SEO services efficiently.",
  },
  {
    question: "Can I track my competitors with Promptwatch?",
    answer: "Yes! Competitor tracking is a core feature. See how often competitors are mentioned, compare visibility scores, and identify opportunities where you can outperform them in AI responses.",
  },
  {
    question: "How does Promptwatch write content for me?",
    answer: "Promptwatch provides AI-powered content recommendations based on gaps we identify in AI responses. Our platform suggests topics, keywords, and content structures that are more likely to be cited by AI search engines.",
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
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 mb-6">
              Learn about AI visibility monitoring and how Promptwatch helps
              your brand succeed in AI search.
            </p>
            <p className="text-gray-600">
              Want a demo of Promptwatch?{" "}
              <Link href="#" className="text-[#1972F5] hover:underline font-medium">
                Book a demo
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
