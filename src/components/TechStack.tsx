"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const technologies = [
  { name: "React", icon: "/tech/react.svg", category: "Frontend" },
  { name: "Next.js", icon: "/tech/nextjs.svg", category: "Frontend" },
  { name: "Redux", icon: "/tech/redux.svg", category: "Frontend" },
  { name: "TailwindCSS", icon: "/tech/tailwindcss.svg", category: "Frontend" },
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

const categoryColors: Record<string, string> = {
  Frontend: "from-blue-400 to-blue-600",
  Language: "from-amber-400 to-orange-500",
  Mobile: "from-green-400 to-emerald-600",
  Backend: "from-violet-400 to-purple-600",
  Cloud: "from-cyan-400 to-blue-500",
  DevOps: "from-rose-400 to-pink-600",
  Database: "from-teal-400 to-cyan-600",
  AI: "from-fuchsia-400 to-purple-500",
};

export default function TechStack() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 nebula-bg opacity-50" />

      <div ref={ref} className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
            Technology
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Our <span className="gradient-text">Tech Universe</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            We master a constellation of technologies to build solutions that are
            fast, scalable, and future-proof.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.03 }}
              whileHover={{ scale: 1.12, y: -8, boxShadow: "0 0 30px rgba(99, 102, 241, 0.15)" }}
              className="glass glass-hover rounded-xl px-5 py-3.5 cursor-default group"
            >
              <div className="flex items-center gap-3">
                <div className="relative w-6 h-6 flex-shrink-0">
                  <Image
                    src={tech.icon}
                    alt={tech.name}
                    fill
                    className="object-contain brightness-90 group-hover:brightness-125 transition-all duration-300"
                    sizes="24px"
                  />
                </div>
                <span className="text-sm font-medium text-foreground/70 group-hover:text-foreground transition-colors">
                  {tech.name}
                </span>
                <div
                  className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${categoryColors[tech.category]} opacity-50 group-hover:opacity-100 transition-opacity`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
