"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const ease = [0.23, 1, 0.32, 1] as const;

const steps = [
    {
        phase: "01",
        title: "Planning & Strategy",
        description:
            "We map your vision into a detailed roadmap, defining architecture, technology stack, and milestones for a successful launch trajectory.",
        icon: (
            <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"
                />
            </svg>
        ),
        accent: "from-sky-400 to-cyan-400",
    },
    {
        phase: "02",
        title: "Development",
        description:
            "Our engineers bring your project to life with clean, efficient code using agile methodologies and continuous integration.",
        icon: (
            <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                />
            </svg>
        ),
        accent: "from-emerald-400 to-teal-400",
    },
    {
        phase: "03",
        title: "Testing",
        description:
            "Rigorous quality assurance through automated testing, performance benchmarking, and security audits ensure flawless operation.",
        icon: (
            <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                />
            </svg>
        ),
        accent: "from-amber-400 to-orange-400",
    },
    {
        phase: "04",
        title: "Deployment & Launch",
        description:
            "Smooth deployment to production with monitoring, optimization, and ongoing support to ensure a successful orbit.",
        icon: (
            <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
                />
            </svg>
        ),
        accent: "from-rose-400 to-pink-400",
    },
];

export default function Process() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [activeStep, setActiveStep] = useState<number | null>(null);

    return (
        <section id="process" className="relative py-32">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-foreground/[0.04] to-transparent" />

            <div ref={ref} className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{
                        opacity: 0,
                        transform: "translateY(20px)",
                        filter: "blur(10px)",
                    }}
                    animate={
                        inView
                            ? {
                                  opacity: 1,
                                  transform: "translateY(0px)",
                                  filter: "blur(0px)",
                              }
                            : {}
                    }
                    transition={{ duration: 0.8, ease }}
                    className="mb-16"
                >
                    <span className="inline-flex items-center rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.15em] font-medium bg-accent/10 text-accent/80 ring-1 ring-accent/20 mb-6">
                        How We Work
                    </span>
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                        Our <span className="text-accent">Flight Plan</span>
                    </h2>
                    <p className="text-foreground/50 text-lg max-w-2xl leading-relaxed">
                        A proven process refined through dozens of successful
                        launches, designed to deliver excellence at every stage.
                    </p>
                </motion.div>

                <div className="relative">
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-foreground/[0.04] to-transparent -translate-y-1/2" />

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {steps.map((step, i) => (
                            <motion.div
                                key={step.phase}
                                initial={{
                                    opacity: 0,
                                    transform: "translateY(24px)",
                                    filter: "blur(8px)",
                                }}
                                animate={
                                    inView
                                        ? {
                                              opacity: 1,
                                              transform: "translateY(0px)",
                                              filter: "blur(0px)",
                                          }
                                        : {}
                                }
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.1,
                                    ease,
                                }}
                                className="relative group cursor-pointer"
                                onMouseEnter={() => setActiveStep(i)}
                                onMouseLeave={() => setActiveStep(null)}
                            >
                                {/* Double-Bezel Outer Shell */}
                                <div
                                    className="bg-white/[0.02] ring-1 p-1.5 rounded-[1.5rem] h-full"
                                    style={{
                                        transition:
                                            "box-shadow 400ms cubic-bezier(0.23,1,0.32,1)",
                                        boxShadow:
                                            activeStep === i
                                                ? "0 20px 60px -20px rgba(52, 211, 153, 0.12)"
                                                : "none",
                                        outlineColor:
                                            activeStep === i
                                                ? "rgba(255,255,255,0.08)"
                                                : "rgba(255,255,255,0.05)",
                                    }}
                                >
                                    {/* Inner Core */}
                                    <div className="bg-surface/80 rounded-[calc(1.5rem-6px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-8 h-full relative overflow-hidden">
                                        <motion.div
                                            className="absolute -right-4 -top-6 text-8xl font-bold text-foreground/[0.03] select-none"
                                            style={{
                                                fontFamily:
                                                    "var(--font-space-grotesk)",
                                            }}
                                            animate={
                                                activeStep === i
                                                    ? {
                                                          opacity: 0.08,
                                                          scale: 1.1,
                                                      }
                                                    : {
                                                          opacity: 0.03,
                                                          scale: 1,
                                                      }
                                            }
                                        >
                                            {step.phase}
                                        </motion.div>

                                        <div className="relative z-10">
                                            <motion.div
                                                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.accent} flex items-center justify-center text-white mb-5`}
                                                animate={
                                                    activeStep === i
                                                        ? {
                                                              transform:
                                                                  "rotate(12deg) scale(1.08)",
                                                          }
                                                        : {
                                                              transform:
                                                                  "rotate(0deg) scale(1)",
                                                          }
                                                }
                                                transition={{
                                                    duration: 0.3,
                                                    ease,
                                                }}
                                            >
                                                {step.icon}
                                            </motion.div>
                                            <h3
                                                className="text-lg font-bold mb-3 text-foreground"
                                                style={{
                                                    fontFamily:
                                                        "var(--font-space-grotesk)",
                                                }}
                                            >
                                                {step.title}
                                            </h3>
                                            <p className="text-foreground/40 text-sm leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>

                                        <motion.div
                                            className={`absolute bottom-4 right-4 w-2.5 h-2.5 rounded-full bg-gradient-to-r ${step.accent}`}
                                            animate={
                                                activeStep === i
                                                    ? {
                                                          scale: [1, 1.5, 1],
                                                          opacity: 1,
                                                      }
                                                    : { scale: 1, opacity: 0.2 }
                                            }
                                            transition={{
                                                duration: 1,
                                                repeat:
                                                    activeStep === i
                                                        ? Infinity
                                                        : 0,
                                            }}
                                        />
                                    </div>
                                </div>

                                {i < steps.length - 1 && (
                                    <div className="hidden lg:flex absolute top-1/2 -right-3 w-6 items-center justify-center -translate-y-1/2 z-20">
                                        <div className="w-full h-px bg-foreground/[0.06]" />
                                        <div className="absolute w-1.5 h-1.5 rounded-full bg-foreground/10 right-0" />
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
