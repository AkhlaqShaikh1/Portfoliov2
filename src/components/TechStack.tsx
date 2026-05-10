"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const ease = [0.23, 1, 0.32, 1] as const;

const technologies = [
    { name: "React", icon: "/tech/react.svg", category: "Frontend" },
    { name: "Next.js", icon: "/tech/nextjs.svg", category: "Frontend" },
    { name: "Redux", icon: "/tech/redux.svg", category: "Frontend" },
    {
        name: "TailwindCSS",
        icon: "/tech/tailwindcss.svg",
        category: "Frontend",
    },
    { name: "Flutter", icon: "/tech/flutter.svg", category: "Mobile" },
    { name: "TypeScript", icon: "/tech/typescript.svg", category: "Language" },
    { name: "JavaScript", icon: "/tech/javascript.svg", category: "Language" },
    { name: "Python", icon: "/tech/python.svg", category: "Language" },
    { name: "Go", icon: "/tech/go.svg", category: "Language" },
    { name: "SQL", icon: "/tech/sql.svg", category: "Language" },
    { name: "NestJS", icon: "/tech/nestjs.svg", category: "Backend" },
    { name: "Django", icon: "/tech/django.svg", category: "Backend" },
    { name: "Express", icon: "/tech/express.svg", category: "Backend" },
    { name: "Fastify", icon: "/tech/fastify.svg", category: "Backend" },
    { name: "AWS", icon: "/tech/AWS.svg", category: "Cloud" },
    { name: "Azure", icon: "/tech/Azure.svg", category: "Cloud" },
    { name: "Docker", icon: "/tech/docker.svg", category: "DevOps" },
    { name: "Firebase", icon: "/tech/firebase.svg", category: "Cloud" },
    { name: "PostgreSQL", icon: "/tech/postgresql.svg", category: "Database" },
    { name: "MongoDB", icon: "/tech/mongo.svg", category: "Database" },
    { name: "MySQL", icon: "/tech/mysql.svg", category: "Database" },
    { name: "OpenAI", icon: "/tech/openAI.png", category: "AI" },
    { name: "TensorFlow", icon: "/tech/tensorflow.svg", category: "AI" },
    { name: "Hugging Face", icon: "/tech/hugging.png", category: "AI" },
    { name: "Pinecone", icon: "/tech/pinecone.png", category: "AI" },
    { name: "Mistral AI", icon: "/tech/mistral-AI.svg", category: "AI" },
    { name: "Make", icon: "/tech/make.png", category: "AI" },
    { name: "N8N", icon: "/tech/n8n.png", category: "AI" },
];

export default function TechStack() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section className="relative py-32 overflow-hidden">
            <div className="absolute inset-0 nebula-bg opacity-50" />

            <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{
                        opacity: 0,
                        transform: "translateY(30px)",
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
                        Technology
                    </span>
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                        Our <span className="text-accent">Tech Universe</span>
                    </h2>
                    <p className="text-foreground/50 text-lg max-w-2xl leading-relaxed">
                        We master a constellation of technologies to build
                        solutions that are fast, scalable, and future-proof.
                    </p>
                </motion.div>

                <div className="flex flex-wrap gap-3">
                    {technologies.map((tech, i) => (
                        <motion.div
                            key={tech.name}
                            initial={{
                                opacity: 0,
                                transform: "scale(0.95)",
                                filter: "blur(6px)",
                            }}
                            animate={
                                inView
                                    ? {
                                          opacity: 1,
                                          transform: "scale(1)",
                                          filter: "blur(0px)",
                                      }
                                    : {}
                            }
                            transition={{
                                duration: 0.4,
                                delay: i * 0.03,
                                ease,
                            }}
                            whileHover={{
                                transform: "scale(1.08) translateY(-4px)",
                            }}
                            className="glass glass-hover rounded-xl px-5 py-3.5 cursor-default group"
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative w-6 h-6 flex-shrink-0">
                                    <Image
                                        src={tech.icon}
                                        alt={tech.name}
                                        fill
                                        className="object-contain brightness-90 group-hover:brightness-125"
                                        style={{
                                            transition:
                                                "filter 300ms cubic-bezier(0.23,1,0.32,1)",
                                        }}
                                        sizes="24px"
                                    />
                                </div>
                                <span
                                    className="text-sm font-medium text-foreground/60 group-hover:text-foreground"
                                    style={{
                                        transition:
                                            "color 200ms cubic-bezier(0.23,1,0.32,1)",
                                    }}
                                >
                                    {tech.name}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
