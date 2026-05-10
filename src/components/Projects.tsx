"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import TiltCard from "./TiltCard";
import Moon from "./Moon";

const ease = [0.23, 1, 0.32, 1] as const;

const projects = [
    {
        title: "A HTTP Server in Rust",
        description:
            "A simple HTTP server written in Rust using the standard library. It can serve static files and dynamic content.",
        tags: ["Rust"],
        accent: "from-orange-400 to-red-400",
        image: "/projects/rust.jpg",
        link: "https://github.com/AkhlaqShaikh1/HTTP-Rust-Server",
    },
    {
        title: "Recruit Easy",
        description:
            "RecruitEasy is an AI powered recruitment platform that streamlines the hiring process by automatically matching and ranking candidates against job descriptions.",
        tags: ["TypeScript", "Redux", "React"],
        accent: "from-sky-400 to-cyan-400",
        image: "/projects/recruit.png",
        link: "https://recruit-easy.vercel.app/",
    },
    {
        title: "Commercio",
        description:
            "A blockchain-based e-commerce platform built using Flutter, MongoDB, Ethereum, and Solidity and ExpressJS for the backend.",
        tags: ["Flutter", "MongoDB", "Solidity", "Node.js"],
        accent: "from-emerald-400 to-teal-400",
        image: "/projects/commercio.png",
        link: "https://github.com/AkhlaqShaikh1/",
    },
    {
        title: "Ship Go",
        description:
            "ShipGo delivers luggage and sporting equipment door to door from $34.99, eliminating airport baggage fees and hassles with insured tracking service.",
        tags: ["MongoDB", "TypeScript", "Node.js"],
        accent: "from-teal-400 to-cyan-400",
        image: "/projects/lugage.png",
        link: "https://www.shipgo.com/",
    },
    {
        title: "ShipGo Application",
        description:
            "Travel the world and earn money by delivering goods internationally using your extra luggage space with ShipGo's flexible delivery app.",
        tags: ["Flutter"],
        accent: "from-emerald-400 to-green-400",
        image: "/projects/shipgo.png",
        link: "https://play.google.com/store/apps/details?id=com.shipgo.shipgo",
    },
    {
        title: "ShipGo-Live",
        description:
            "Travel the world and earn money by delivering goods internationally using your extra luggage space with ShipGo's flexible delivery app.",
        tags: ["Flutter"],
        accent: "from-cyan-400 to-sky-400",
        image: "/projects/shipgo.png",
        link: "https://apps.apple.com/us/app/shipgo-live/id6744827048",
    },
    {
        title: "German Excel",
        description:
            "GermanExcel offers online courses and model test e-books to help students prepare for German language exams (Telc A2-B1, DTZ, and Telc B1).",
        tags: ["TailwindCSS", "Node.js"],
        accent: "from-amber-400 to-orange-400",
        image: "/projects/german.jpg",
        link: "https://www.germanexcel.com/",
    },
    {
        title: "Peets Express Restoration",
        description:
            "Peets Express Restoration is a 24/7 water damage restoration and mold remediation company serving homeowners in the Sacramento area.",
        tags: ["WordPress"],
        accent: "from-sky-400 to-blue-400",
        image: "/projects/peets.webp",
        link: "https://www.peetsexpressrestoration.com/landing-page/",
    },
    {
        title: "Vincent deFilippo",
        description:
            "Vincent deFilippo is a New York-based life coach and Monroe College professor offering career consulting services.",
        tags: ["WordPress"],
        accent: "from-rose-400 to-pink-400",
        image: "/projects/career.jpg",
        link: "https://www.vincentdefilippo.com/career-mentor",
    },
    {
        title: "SabSuno Website",
        description:
            "SabSuno is a collaborative audiobook platform that enables users to discover, listen to, and create their own audiobooks.",
        tags: ["React", "NestJS"],
        accent: "from-cyan-400 to-teal-400",
        image: "/projects/sabsuno.png",
        link: "https://sabsuno.com/",
    },
    {
        title: "SabSuno Portal",
        description:
            "SabSuno Reader Portal is the creator and editor hub where content creators can record, edit, and publish audiobooks.",
        tags: ["React", "NestJS"],
        accent: "from-teal-400 to-emerald-400",
        image: "/projects/sabsuno-portal.png",
        link: "https://ssabcs.com/",
    },
    {
        title: "SabSuno App",
        description:
            "SabSuno is a mobile audiobook app that enables users to discover and listen to audiobooks.",
        tags: ["Flutter"],
        accent: "from-emerald-400 to-cyan-400",
        image: "/projects/sabsuno-app.jpeg",
        link: "https://apps.apple.com/us/app/sabsuno/id6758136750",
    },
];

const spanClasses = [
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
    "md:col-span-7",
    "md:col-span-5",
    "md:col-span-5",
    "md:col-span-7",
];

export default function Projects() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <section id="projects" className="relative py-32">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
            <div className="absolute inset-0 nebula-bg opacity-30" />

            <div className="absolute right-[-3%] top-[15%] hidden xl:block opacity-20">
                <Moon
                    size={120}
                    glowColor="rgba(52, 211, 153, 0.15)"
                    interactive={false}
                />
            </div>
            <div className="absolute left-[-2%] bottom-[10%] hidden xl:block opacity-15">
                <Moon
                    size={80}
                    glowColor="rgba(52, 211, 153, 0.1)"
                    interactive={false}
                />
            </div>

            <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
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
                        Portfolio
                    </span>
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                        Featured <span className="text-accent">Missions</span>
                    </h2>
                    <p className="text-foreground/50 text-lg max-w-2xl leading-relaxed">
                        Each project is a journey through complex engineering
                        challenges, delivering solutions that make an impact.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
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
                                delay: i * 0.05,
                                ease,
                            }}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <TiltCard className="h-full">
                                {/* Double-Bezel Outer Shell */}
                                <div className="bg-white/[0.02] ring-1 ring-white/[0.05] p-1.5 rounded-[1.5rem] h-full">
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block h-full"
                                    >
                                        {/* Inner Core */}
                                        <div className="bg-surface/80 rounded-[calc(1.5rem-6px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] overflow-hidden group cursor-pointer h-full relative">
                                            <div className="relative h-44 overflow-hidden">
                                                <Image
                                                    src={project.image}
                                                    alt={project.title}
                                                    fill
                                                    className="object-cover group-hover:scale-105"
                                                    style={{
                                                        transition:
                                                            "transform 500ms cubic-bezier(0.23,1,0.32,1)",
                                                    }}
                                                    sizes="(max-width: 768px) 100vw, 60vw"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
                                                <motion.div
                                                    className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${project.accent}`}
                                                    animate={{
                                                        scaleX:
                                                            hoveredIndex === i
                                                                ? 1
                                                                : 0.3,
                                                    }}
                                                    style={{
                                                        transformOrigin: "left",
                                                    }}
                                                    transition={{
                                                        duration: 0.4,
                                                    }}
                                                />
                                            </div>

                                            <div className="p-6 relative">
                                                <h3
                                                    className="text-lg font-bold mb-2 text-foreground group-hover:text-accent"
                                                    style={{
                                                        fontFamily:
                                                            "var(--font-space-grotesk)",
                                                        transition:
                                                            "color 200ms cubic-bezier(0.23,1,0.32,1)",
                                                    }}
                                                >
                                                    {project.title}
                                                </h3>
                                                <p className="text-foreground/40 text-sm leading-relaxed mb-4 line-clamp-2">
                                                    {project.description}
                                                </p>
                                                <div className="flex flex-wrap gap-2">
                                                    {project.tags.map((tag) => (
                                                        <span
                                                            key={tag}
                                                            className="text-xs px-3 py-1 rounded-full bg-accent/5 text-accent/70 ring-1 ring-accent/10"
                                                        >
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>

                                                <motion.div
                                                    className="mt-4 flex items-center gap-2 text-sm text-foreground/25 group-hover:text-accent"
                                                    style={{
                                                        transition:
                                                            "color 200ms cubic-bezier(0.23,1,0.32,1)",
                                                    }}
                                                    animate={
                                                        hoveredIndex === i
                                                            ? { x: 5 }
                                                            : { x: 0 }
                                                    }
                                                >
                                                    View Mission
                                                    <svg
                                                        className="w-4 h-4"
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                        strokeWidth={2}
                                                    >
                                                        <path
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                                                        />
                                                    </svg>
                                                </motion.div>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                            </TiltCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
