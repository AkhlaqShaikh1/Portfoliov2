"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Moon from "./Moon";

const ease = [0.23, 1, 0.32, 1] as const;

const stats = [
    {
        value: "12+",
        label: "Projects Delivered",
        icon: (
            <svg
                className="w-5 h-5"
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
    },
    {
        value: "25+",
        label: "Technologies",
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
            </svg>
        ),
    },
    {
        value: "98.7%",
        label: "Client Satisfaction",
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z"
                />
            </svg>
        ),
    },
    {
        value: "24/7",
        label: "Support",
        icon: (
            <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                />
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
            </svg>
        ),
    },
];

export default function About() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="about" className="relative py-32 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/10 to-transparent" />

            <div className="absolute -left-20 top-1/2 -translate-y-1/2 hidden xl:block opacity-30">
                <Moon
                    size={150}
                    glowColor="rgba(52, 211, 153, 0.1)"
                    interactive={false}
                />
            </div>

            <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{
                            opacity: 0,
                            transform: "translateX(-30px)",
                            filter: "blur(10px)",
                        }}
                        animate={
                            inView
                                ? {
                                      opacity: 1,
                                      transform: "translateX(0px)",
                                      filter: "blur(0px)",
                                  }
                                : {}
                        }
                        transition={{ duration: 0.8, ease }}
                    >
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={inView ? { opacity: 1 } : {}}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center rounded-full px-4 py-1.5 text-[11px] uppercase tracking-[0.15em] font-medium bg-accent/10 text-accent/80 ring-1 ring-accent/20 mb-6"
                        >
                            About Us
                        </motion.span>
                        <h2
                            className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
                            style={{ fontFamily: "var(--font-space-grotesk)" }}
                        >
                            Building Digital
                            <span className="text-accent"> Galaxies</span>
                        </h2>
                        <p className="text-foreground/50 text-lg leading-relaxed mb-6 max-w-[60ch]">
                            At Coms Advance Engineering, we are a team of
                            passionate developers, designers, and innovators
                            dedicated to crafting exceptional digital
                            experiences. We combine cutting-edge technology with
                            creative thinking to deliver solutions that
                            transcend expectations.
                        </p>
                        <p className="text-foreground/50 text-lg leading-relaxed max-w-[60ch]">
                            From AI-powered platforms to blockchain ecosystems,
                            we navigate the entire technology universe to find
                            the perfect solution for your vision.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{
                                    opacity: 0,
                                    transform: "translateY(16px) scale(0.96)",
                                    filter: "blur(8px)",
                                }}
                                animate={
                                    inView
                                        ? {
                                              opacity: 1,
                                              transform:
                                                  "translateY(0px) scale(1)",
                                              filter: "blur(0px)",
                                          }
                                        : {}
                                }
                                transition={{
                                    duration: 0.6,
                                    delay: 0.3 + i * 0.08,
                                    ease,
                                }}
                            >
                                {/* Double-Bezel Outer Shell */}
                                <div className="bg-white/[0.02] ring-1 ring-white/[0.05] p-1.5 rounded-[1.25rem]">
                                    {/* Inner Core */}
                                    <motion.div
                                        whileHover={{
                                            boxShadow:
                                                "0 20px 40px -15px rgba(0, 0, 0, 0.4)",
                                        }}
                                        transition={{ duration: 0.3, ease }}
                                        className="bg-surface/80 rounded-[calc(1.25rem-6px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-6 text-center cursor-default"
                                    >
                                        <div className="text-accent/60 mb-3 flex justify-center">
                                            {stat.icon}
                                        </div>
                                        <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                                            {stat.value}
                                        </div>
                                        <div className="text-sm text-foreground/40">
                                            {stat.label}
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
