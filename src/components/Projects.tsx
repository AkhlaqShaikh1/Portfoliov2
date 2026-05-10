"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import TiltCard from "./TiltCard";
import Moon from "./Moon";

const projects = [
  {
    title: "A HTTP Server in Rust",
    description: "A simple HTTP server written in Rust using the standard library. It can serve static files and dynamic content.",
    tags: ["Rust"],
    gradient: "from-orange-500 to-red-500",
    accent: "#f97316",
    image: "/projects/rust.jpg",
    link: "https://github.com/AkhlaqShaikh1/HTTP-Rust-Server",
  },
  {
    title: "Recruit Easy",
    description: "RecruitEasy is an AI powered recruitment platform that streamlines the hiring process by automatically matching and ranking candidates against job descriptions.",
    tags: ["TypeScript", "Redux", "React"],
    gradient: "from-blue-500 to-indigo-500",
    accent: "#6366f1",
    image: "/projects/recruit.png",
    link: "https://recruit-easy.vercel.app/",
  },
  {
    title: "Commercio",
    description: "A blockchain-based e-commerce platform built using Flutter, MongoDB, Ethereum, and Solidity and ExpressJS for the backend.",
    tags: ["Flutter", "MongoDB", "Solidity", "Node.js"],
    gradient: "from-purple-500 to-pink-500",
    accent: "#a855f7",
    image: "/projects/commercio.png",
    link: "https://github.com/AkhlaqShaikh1/",
  },
  {
    title: "Ship Go",
    description: "ShipGo delivers luggage and sporting equipment door to door from $34.99, eliminating airport baggage fees and hassles with insured tracking service.",
    tags: ["MongoDB", "TypeScript", "Node.js"],
    gradient: "from-green-500 to-teal-500",
    accent: "#10b981",
    image: "/projects/lugage.png",
    link: "https://www.shipgo.com/",
  },
  {
    title: "ShipGo Application",
    description: "Travel the world and earn money by delivering goods internationally using your extra luggage space with ShipGo's flexible delivery app.",
    tags: ["Flutter"],
    gradient: "from-emerald-500 to-green-500",
    accent: "#059669",
    image: "/projects/shipgo.png",
    link: "https://play.google.com/store/apps/details?id=com.shipgo.shipgo",
  },
  {
    title: "ShipGo-Live",
    description: "Travel the world and earn money by delivering goods internationally using your extra luggage space with ShipGo's flexible delivery app.",
    tags: ["Flutter"],
    gradient: "from-teal-500 to-cyan-500",
    accent: "#14b8a6",
    image: "/projects/shipgo.png",
    link: "https://apps.apple.com/us/app/shipgo-live/id6744827048",
  },
  {
    title: "German Excel",
    description: "GermanExcel offers online courses and model test e-books to help students prepare for German language exams (Telc A2-B1, DTZ, and Telc B1).",
    tags: ["TailwindCSS", "Node.js"],
    gradient: "from-amber-500 to-yellow-500",
    accent: "#f59e0b",
    image: "/projects/german.jpg",
    link: "https://www.germanexcel.com/",
  },
  {
    title: "Peets Express Restoration",
    description: "Peets Express Restoration is a 24/7 water damage restoration and mold remediation company serving homeowners in the Sacramento area.",
    tags: ["WordPress"],
    gradient: "from-sky-500 to-blue-500",
    accent: "#0ea5e9",
    image: "/projects/peets.webp",
    link: "https://www.peetsexpressrestoration.com/landing-page/",
  },
  {
    title: "Vincent deFilippo",
    description: "Vincent deFilippo is a New York-based life coach and Monroe College professor offering career consulting services.",
    tags: ["WordPress"],
    gradient: "from-rose-500 to-pink-500",
    accent: "#f43f5e",
    image: "/projects/career.jpg",
    link: "https://www.vincentdefilippo.com/career-mentor",
  },
  {
    title: "SabSuno Website",
    description: "SabSuno is a collaborative audiobook platform that enables users to discover, listen to, and create their own audiobooks.",
    tags: ["React", "NestJS"],
    gradient: "from-cyan-500 to-blue-500",
    accent: "#06b6d4",
    image: "/projects/sabsuno.png",
    link: "https://sabsuno.com/",
  },
  {
    title: "SabSuno Portal",
    description: "SabSuno Reader Portal is the creator and editor hub where content creators can record, edit, and publish audiobooks.",
    tags: ["React", "NestJS"],
    gradient: "from-indigo-500 to-violet-500",
    accent: "#8b5cf6",
    image: "/projects/sabsuno-portal.png",
    link: "https://ssabcs.com/",
  },
  {
    title: "SabSuno App",
    description: "SabSuno is a mobile audiobook app that enables users to discover and listen to audiobooks.",
    tags: ["Flutter"],
    gradient: "from-violet-500 to-purple-500",
    accent: "#7c3aed",
    image: "/projects/sabsuno-app.jpeg",
    link: "https://apps.apple.com/us/app/sabsuno/id6758136750",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="relative py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute inset-0 nebula-bg opacity-30" />

      <div className="absolute right-[-3%] top-[15%] hidden xl:block opacity-30">
        <Moon size={120} glowColor="rgba(6, 182, 212, 0.2)" interactive={false} />
      </div>
      <div className="absolute left-[-2%] bottom-[10%] hidden xl:block opacity-20">
        <Moon size={80} glowColor="rgba(168, 85, 247, 0.15)" interactive={false} />
      </div>

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
            Portfolio
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Featured <span className="gradient-text">Missions</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Each project is a journey through complex engineering challenges,
            delivering solutions that make an impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <TiltCard className="h-full">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-full"
                >
                  <div className="glass rounded-2xl overflow-hidden group cursor-pointer h-full relative">
                    {/* Project image */}
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-transparent" />
                      <motion.div
                        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}
                        animate={{ scaleX: hoveredIndex === i ? 1 : 0.3 }}
                        style={{ transformOrigin: "left" }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>

                    <div className="p-6 relative">
                      <motion.div
                        className="absolute top-3 right-4 w-8 h-8 rounded-full opacity-20"
                        style={{ background: `radial-gradient(circle at 30% 30%, ${project.accent}, transparent)` }}
                        animate={hoveredIndex === i ? { scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] } : {}}
                        transition={{ duration: 2, repeat: Infinity }}
                      />

                      <h3
                        className="text-lg font-bold mb-2 text-foreground group-hover:text-primary-light transition-colors duration-300"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-foreground/50 text-sm leading-relaxed mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary-light border border-primary/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <motion.div
                        className="mt-4 flex items-center gap-2 text-sm text-foreground/30 group-hover:text-primary-light transition-colors"
                        animate={hoveredIndex === i ? { x: 5 } : { x: 0 }}
                      >
                        View Mission
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </motion.div>
                    </div>
                  </div>
                </a>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
