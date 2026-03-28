"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollAnimation, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

interface TestimonialsProps {
  variant?: "default" | "alt";
}

const testimonials = [
  {
    company: "CenterParcs",
    logo: "https://ext.same-assets.com/1601663821/1475742633.svg",
    quote: "Promptwatch stands out due to how practical it is. A tool built for real business needs in the growing AI Search space",
    author: "Pim Broekstra",
    role: "SEO manager, Center Parcs",
    avatar: "https://ext.same-assets.com/1601663821/2021751278.jpeg",
  },
  {
    company: "elaboratum",
    logo: "https://ext.same-assets.com/1601663821/2817954833.svg",
    quote: "Promptwatch is a game changer for us. It shows brands actionable insights on their AI Visibility",
    author: "Alessandro Di Vito",
    role: "Managing Consultant, Elaboratum",
    avatar: "https://ext.same-assets.com/1601663821/2706140682.jpeg",
  },
];

const altTestimonials = [
  {
    company: "wortell",
    logo: "https://ext.same-assets.com/1601663821/1162669240.png",
    quote: "The regular updates and visibility monitoring from Promptwatch is great. This helps us focus our efforts",
    author: "Tom de Bakker",
    role: "Head of Marketing, Wortell",
    avatar: "https://ext.same-assets.com/1601663821/2187825138.jpeg",
  },
  {
    company: "REVISTO",
    logo: "https://ext.same-assets.com/1601663821/2594819813.svg",
    quote: "We get clients discovered on AI platforms like ChatGPT by tracking AI-generated answers and optimizing with real data",
    author: "Rens de Jonge",
    role: "Owner, Revisto Marketing",
    avatar: "https://ext.same-assets.com/1601663821/3967867079.jpeg",
  },
];

export function Testimonials({ variant = "default" }: TestimonialsProps) {
  const items = variant === "alt" ? altTestimonials : testimonials;

  return (
    <section className={`py-16 ${variant === "alt" ? "bg-gradient-to-b from-blue-50/50 to-white" : "bg-gradient-to-b from-gray-50 to-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid md:grid-cols-2 gap-8" staggerDelay={0.2}>
          {items.map((testimonial) => (
            <StaggerItem key={testimonial.company}>
              <motion.div
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm h-full"
                whileHover={{
                  y: -8,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Company Logo */}
                <motion.div
                  className="mb-6"
                  whileHover={{ scale: 1.05 }}
                >
                  <Image
                    src={testimonial.logo}
                    alt={testimonial.company}
                    width={120}
                    height={32}
                    className="h-6 w-auto object-contain"
                  />
                </motion.div>

                {/* Quote */}
                <blockquote className="text-lg font-medium text-gray-900 mb-6">
                  "{testimonial.quote}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <motion.div whileHover={{ scale: 1.1 }}>
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.author}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  </motion.div>
                  <div>
                    <p className="font-medium text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
