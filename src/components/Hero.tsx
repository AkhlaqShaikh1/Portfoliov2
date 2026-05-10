"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Moon from "./Moon";

const ease = [0.23, 1, 0.32, 1] as const;

export default function Hero() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const moonY = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const moonScale = useTransform(scrollYProgress, [0, 1], [1, 0.6]);
    const textY = useTransform(scrollYProgress, [0, 1], [0, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[100dvh] flex items-center overflow-hidden"
        >
            <div className="absolute inset-0 nebula-bg" />
            <div className="absolute top-1/4 left-1/6 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] animate-float" />
            <div className="absolute bottom-1/3 right-1/6 w-[400px] h-[400px] bg-accent/3 rounded-full blur-[120px] animate-float-slow" />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-accent/5 rounded-full animate-spin-slow" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-foreground/[0.03] rounded-full animate-spin-reverse" />
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-accent/[0.02] rounded-full animate-spin-slow"
                style={{ animationDuration: "90s" }}
            />

            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] animate-spin-slow"
                style={{ animationDuration: "25s" }}
            >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-accent/60" />
            </div>
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] animate-spin-reverse"
                style={{ animationDuration: "18s" }}
            >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-foreground/20" />
            </div>

            <motion.div
                className="relative z-10 max-w-7xl mx-auto px-6 w-full"
                style={{ y: textY, opacity }}
            >
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left: Content */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            transform: "translateY(30px)",
                            filter: "blur(10px)",
                        }}
                        animate={{
                            opacity: 1,
                            transform: "translateY(0px)",
                            filter: "blur(0px)",
                        }}
                        transition={{ duration: 0.8, ease }}
                    >
                        <h1
                            className="text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-8"
                            style={{ fontFamily: "var(--font-space-grotesk)" }}
                        >
                            {["Transforming", null, "Digital Experiences"].map(
                                (text, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{
                                            opacity: 0,
                                            transform: "translateY(30px)",
                                            filter: "blur(8px)",
                                        }}
                                        animate={{
                                            opacity: 1,
                                            transform: "translateY(0px)",
                                            filter: "blur(0px)",
                                        }}
                                        transition={{
                                            duration: 0.7,
                                            delay: 0.3 + i * 0.15,
                                            ease,
                                        }}
                                        className={`block ${i === 1 ? "text-accent" : ""}`}
                                    >
                                        {i === 1 ? "Concepts Into" : text}
                                    </motion.span>
                                ),
                            )}
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, filter: "blur(6px)" }}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            transition={{ duration: 0.6, delay: 0.9, ease }}
                            className="text-lg md:text-xl text-foreground/50 max-w-lg mb-10 leading-relaxed"
                        >
                            We engineer cutting-edge web applications,
                            AI-powered platforms, and blockchain solutions that
                            propel your business forward.
                        </motion.p>

                        <motion.div
                            initial={{
                                opacity: 0,
                                transform: "translateY(12px)",
                            }}
                            animate={{
                                opacity: 1,
                                transform: "translateY(0px)",
                            }}
                            transition={{ duration: 0.5, delay: 1.1, ease }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <motion.a
                                href="#contact"
                                className="group inline-flex items-center gap-3 pl-7 pr-2 py-2 rounded-full font-medium bg-accent text-zinc-950"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 25,
                                }}
                            >
                                Launch Your Project
                                <span
                                    className="w-9 h-9 rounded-full bg-zinc-950/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px"
                                    style={{
                                        transition:
                                            "transform 200ms cubic-bezier(0.23,1,0.32,1)",
                                    }}
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2.5}
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                                        />
                                    </svg>
                                </span>
                            </motion.a>
                            <motion.a
                                href="#projects"
                                className="px-8 py-4 rounded-full font-medium glass text-foreground ring-1 ring-white/[0.06]"
                                whileHover={{
                                    scale: 1.03,
                                    boxShadow:
                                        "0 0 30px rgba(52, 211, 153, 0.08)",
                                }}
                                whileTap={{ scale: 0.97 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 400,
                                    damping: 25,
                                }}
                            >
                                Explore Our Work
                            </motion.a>
                        </motion.div>
                    </motion.div>

                    {/* Right: Moon */}
                    <motion.div
                        className="relative flex justify-center lg:justify-end"
                        style={{ y: moonY, scale: moonScale }}
                    >
                        <div className="relative">
                            <Moon size={320} />
                            <motion.div
                                className="absolute -top-8 -left-12 hidden lg:block"
                                style={{
                                    y: useTransform(
                                        scrollYProgress,
                                        [0, 1],
                                        [0, 60],
                                    ),
                                }}
                            >
                                <Moon
                                    size={50}
                                    glowColor="rgba(52, 211, 153, 0.15)"
                                    interactive={false}
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 0.6, ease }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex"
                >
                    <motion.div
                        animate={{
                            transform: [
                                "translateY(0px)",
                                "translateY(10px)",
                                "translateY(0px)",
                            ],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: [0.77, 0, 0.175, 1],
                        }}
                        className="flex flex-col items-center gap-2"
                    >
                        <span className="text-xs text-foreground/20 uppercase tracking-widest">
                            Scroll
                        </span>
                        <div className="w-6 h-10 rounded-full border-2 border-foreground/10 flex items-start justify-center p-1.5">
                            <motion.div
                                animate={{
                                    transform: [
                                        "translateY(0px)",
                                        "translateY(12px)",
                                        "translateY(0px)",
                                    ],
                                }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    ease: [0.77, 0, 0.175, 1],
                                }}
                                className="w-1.5 h-2.5 rounded-full bg-accent"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            </motion.div>
        </section>
    );
}
