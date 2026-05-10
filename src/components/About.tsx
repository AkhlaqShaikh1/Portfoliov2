"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Moon from "./Moon";

const stats = [
  { value: "12+", label: "Projects Delivered", icon: "🛰️" },
  { value: "25+", label: "Technologies", icon: "⚡" },
  { value: "100%", label: "Client Satisfaction", icon: "🌟" },
  { value: "24/7", label: "Support", icon: "🔭" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      {/* Floating moon accent */}
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 hidden xl:block opacity-40">
        <Moon size={150} glowColor="rgba(99, 102, 241, 0.15)" interactive={false} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-sm uppercase tracking-widest text-accent mb-4 block"
            >
              About Us
            </motion.span>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Building Digital
              <span className="gradient-text"> Galaxies</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-6">
              At Coms Advance Engineering, we are a team of passionate developers,
              designers, and innovators dedicated to crafting exceptional digital
              experiences. We combine cutting-edge technology with creative thinking
              to deliver solutions that transcend expectations.
            </p>
            <p className="text-foreground/60 text-lg leading-relaxed">
              From AI-powered platforms to blockchain ecosystems, we navigate the
              entire technology universe to find the perfect solution for your vision.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 0 40px rgba(99, 102, 241, 0.15)",
                }}
                className="glass glass-hover rounded-2xl p-6 text-center cursor-default group"
              >
                <motion.div
                  className="text-2xl mb-2"
                  whileHover={{ scale: 1.3, rotate: 10 }}
                >
                  {stat.icon}
                </motion.div>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-foreground/50">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
