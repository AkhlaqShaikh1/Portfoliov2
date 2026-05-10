"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative py-12 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Image
              src="/logo.png"
              alt="Coms Advance Engineering"
              width={140}
              height={42}
              className="h-9 w-auto brightness-110"
            />
          </motion.div>

          <div className="flex items-center gap-8">
            {["About", "Services", "Projects", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-foreground/50 hover:text-foreground transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          <p className="text-sm text-foreground/30">
            &copy; 2025 Coms Advance Engineering. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
