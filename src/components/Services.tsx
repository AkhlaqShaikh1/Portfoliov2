"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import TiltCard from "./TiltCard";

const ease = [0.23, 1, 0.32, 1] as const;

const services = [
    {
        title: "Web Development",
        description:
            "Full-stack web applications built with modern frameworks, optimized for performance and scalability across the digital cosmos.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                />
            </svg>
        ),
        accent: "from-sky-400 to-cyan-400",
    },
    {
        title: "AI & Machine Learning",
        description:
            "Intelligent systems powered by OpenAI, TensorFlow, and custom ML models that learn, adapt, and evolve with your business.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
                />
            </svg>
        ),
        accent: "from-amber-400 to-orange-400",
    },
    {
        title: "Mobile Development",
        description:
            "Cross-platform mobile applications with Flutter that deliver native performance and pixel-perfect experiences on every device.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
                />
            </svg>
        ),
        accent: "from-emerald-400 to-teal-400",
    },
    {
        title: "Blockchain Solutions",
        description:
            "Decentralized applications and smart contracts that bring transparency, security, and innovation to your digital ecosystem.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25"
                />
            </svg>
        ),
        accent: "from-rose-400 to-pink-400",
    },
    {
        title: "Cloud Architecture",
        description:
            "Scalable cloud infrastructure on AWS and Azure, designed for high availability and optimal performance across the cosmos.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"
                />
            </svg>
        ),
        accent: "from-cyan-400 to-teal-400",
    },
    {
        title: "DevOps & Automation",
        description:
            "Streamlined CI/CD pipelines, containerization with Docker, and automated workflows that accelerate your development velocity.",
        icon: (
            <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m12.04 12.572l-1.41-.514M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"
                />
            </svg>
        ),
        accent: "from-orange-400 to-red-400",
    },
];

const spanClasses = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
    "md:col-span-7",
    "md:col-span-5",
];

export default function Services() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="services" className="relative py-32">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/10 to-transparent" />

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
                        Services
                    </span>
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                        Our{" "}
                        <span className="text-accent">Stellar Services</span>
                    </h2>
                    <p className="text-foreground/50 text-lg max-w-2xl leading-relaxed">
                        From concept to launch, we provide end-to-end
                        engineering solutions that navigate the complexity of
                        modern software development.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.title}
                            className={spanClasses[i]}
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
                                delay: i * 0.07,
                                ease,
                            }}
                        >
                            <TiltCard className="h-full">
                                {/* Double-Bezel Outer Shell */}
                                <div className="bg-white/[0.02] ring-1 ring-white/[0.05] p-1.5 rounded-[1.5rem] h-full">
                                    {/* Inner Core */}
                                    <div className="bg-surface/80 rounded-[calc(1.5rem-6px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-8 h-full group cursor-default relative overflow-hidden">
                                        <div className="relative z-10">
                                            <motion.div
                                                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.accent} flex items-center justify-center text-white mb-6`}
                                                whileHover={{
                                                    transform:
                                                        "rotate(12deg) scale(1.08)",
                                                }}
                                                transition={{
                                                    duration: 0.25,
                                                    ease,
                                                }}
                                            >
                                                {service.icon}
                                            </motion.div>
                                            <h3
                                                className="text-xl font-bold mb-3 text-foreground"
                                                style={{
                                                    fontFamily:
                                                        "var(--font-space-grotesk)",
                                                }}
                                            >
                                                {service.title}
                                            </h3>
                                            <p className="text-foreground/40 leading-relaxed text-sm">
                                                {service.description}
                                            </p>
                                        </div>

                                        <div
                                            className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${service.accent} opacity-0 group-hover:opacity-30`}
                                            style={{
                                                transition:
                                                    "opacity 350ms cubic-bezier(0.23,1,0.32,1)",
                                            }}
                                        />
                                    </div>
                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
