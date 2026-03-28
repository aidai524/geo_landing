"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

export function DataStats() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats Header */}
        <ScrollAnimation className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our data tells the story
            <br />
            with{" "}
            <motion.span
              className="text-[#1972F5]"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              1,120,500,000
            </motion.span>{" "}
            <span className="animated-underline text-[#1972F5]">citations</span>, clicks, and prompts
          </h2>
          <p className="text-lg text-gray-600">
            As one of the first AI SEO/GEO platforms collecting real prompt data and
            crawler logs, our{" "}
            <span className="animated-underline text-[#1972F5]">insights</span> are featured in leading newspapers and
            research firms worldwide.
          </p>
        </ScrollAnimation>

        {/* Press Logos */}
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center" staggerDelay={0.15}>
          {[
            { src: "https://ext.same-assets.com/1601663821/3705552676.svg", alt: "Yahoo Finance" },
            { src: "https://ext.same-assets.com/1601663821/2298238196.svg", alt: "Wall Street Journal" },
            { src: "https://ext.same-assets.com/1601663821/2282575806.svg", alt: "Seeking Alpha" },
            { src: "https://ext.same-assets.com/1601663821/4222610760.svg", alt: "Axios" },
          ].map((logo) => (
            <StaggerItem key={logo.alt}>
              <motion.div
                whileHover={{ scale: 1.1, filter: "grayscale(0)" }}
                className="grayscale hover:grayscale-0 transition-all cursor-pointer"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={150}
                  height={40}
                  className="h-8 w-auto"
                />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
