"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ScrollAnimation } from "@/components/ui/scroll-animation";

const logos = [
  { name: "CM", src: "https://ext.same-assets.com/1601663821/955091562.svg" },
  { name: "Yelp", src: "https://ext.same-assets.com/1601663821/1838590384.webp" },
  { name: "io", src: "https://ext.same-assets.com/1601663821/1658876351.svg" },
  { name: "Typeform", src: "https://ext.same-assets.com/1601663821/1210830557.svg" },
  { name: "monks", src: "https://ext.same-assets.com/1601663821/3566169976.png" },
];

const extendedLogos = [
  { name: "Independer", src: "https://ext.same-assets.com/1601663821/898020919.svg" },
  { name: "adtraction", src: "https://ext.same-assets.com/1601663821/569400125.png" },
  { name: "Stripe", src: "https://ext.same-assets.com/1601663821/970234233.svg" },
  { name: "Rabobank", src: "https://ext.same-assets.com/1601663821/1722680476.svg" },
  { name: "WPP", src: "https://ext.same-assets.com/1601663821/4148941833.png" },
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
            Promptwatch is trusted by {variant === "extended" ? "6,900+" : "7,020+"} brands and agencies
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
              whileHover={{ scale: 1.1, filter: "grayscale(0)" }}
              className="grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100 cursor-pointer"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={100}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
