"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const steps = [
  {
    phase: "01",
    title: "Planning & Strategy",
    description:
      "We map your vision into a detailed roadmap, defining architecture, technology stack, and milestones for a successful launch trajectory.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
      </svg>
    ),
    color: "from-blue-500 to-indigo-500",
    glowColor: "rgba(99, 102, 241, 0.3)",
  },
  {
    phase: "02",
    title: "Development",
    description:
      "Our engineers bring your project to life with clean, efficient code using agile methodologies and continuous integration.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    color: "from-purple-500 to-pink-500",
    glowColor: "rgba(168, 85, 247, 0.3)",
  },
  {
    phase: "03",
    title: "Testing",
    description:
      "Rigorous quality assurance through automated testing, performance benchmarking, and security audits ensure flawless operation.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    color: "from-cyan-500 to-teal-500",
    glowColor: "rgba(6, 182, 212, 0.3)",
  },
  {
    phase: "04",
    title: "Deployment & Launch",
    description:
      "Smooth deployment to production with monitoring, optimization, and ongoing support to ensure a successful orbit.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
    color: "from-amber-500 to-orange-500",
    glowColor: "rgba(245, 158, 11, 0.3)",
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section id="process" className="relative py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent-purple/30 to-transparent" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
            How We Work
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Our <span className="gradient-text">Flight Plan</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            A proven process refined through dozens of successful launches,
            designed to deliver excellence at every stage.
          </p>
        </motion.div>

        {/* Timeline connector */}
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.phase}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative group cursor-pointer"
                onMouseEnter={() => setActiveStep(i)}
                onMouseLeave={() => setActiveStep(null)}
              >
                <motion.div
                  className="glass rounded-2xl p-8 h-full relative overflow-hidden"
                  animate={activeStep === i ? {
                    borderColor: "rgba(99, 102, 241, 0.4)",
                    boxShadow: `0 0 40px ${step.glowColor}`,
                  } : {
                    borderColor: "rgba(99, 102, 241, 0.15)",
                    boxShadow: "none",
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Phase number background */}
                  <motion.div
                    className="absolute -right-4 -top-6 text-8xl font-bold text-primary/5 select-none"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                    animate={activeStep === i ? { opacity: 0.15, scale: 1.1 } : { opacity: 0.05, scale: 1 }}
                  >
                    {step.phase}
                  </motion.div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-5">
                      <motion.div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-lg`}
                        animate={activeStep === i ? { rotate: 360, scale: 1.1 } : { rotate: 0, scale: 1 }}
                        transition={{ duration: 0.6 }}
                      >
                        {step.icon}
                      </motion.div>
                    </div>
                    <h3
                      className="text-lg font-bold mb-3 text-foreground"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-foreground/50 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Active indicator dot */}
                  <motion.div
                    className={`absolute bottom-4 right-4 w-3 h-3 rounded-full bg-gradient-to-r ${step.color}`}
                    animate={activeStep === i ? { scale: [1, 1.5, 1], opacity: 1 } : { scale: 1, opacity: 0.3 }}
                    transition={{ duration: 1, repeat: activeStep === i ? Infinity : 0 }}
                  />
                </motion.div>

                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 w-6 items-center justify-center -translate-y-1/2 z-20">
                    <motion.div
                      className="w-full h-px bg-primary/30"
                      animate={activeStep === i ? { backgroundColor: "rgba(99, 102, 241, 0.6)" } : {}}
                    />
                    <div className="absolute w-2 h-2 rounded-full bg-primary/30 right-0" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
