"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Moon from "./Moon";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [focused, setFocused] = useState<string | null>(null);

  return (
    <section id="contact" className="relative py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute inset-0 nebula-bg opacity-40" />

      {/* Decorative moon */}
      <div className="absolute left-[-5%] bottom-[10%] hidden xl:block opacity-25">
        <Moon size={180} glowColor="rgba(168, 85, 247, 0.15)" interactive={false} />
      </div>

      <div ref={ref} className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-accent mb-4 block">
            Contact
          </span>
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            Ready to <span className="gradient-text">Launch?</span>
          </h2>
          <p className="text-foreground/60 text-lg max-w-2xl mx-auto">
            Let&apos;s discuss your next mission. Send us a transmission and
            we&apos;ll get back to you at the speed of light.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-3xl p-8 md:p-12 space-y-6 relative overflow-hidden"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Decorative orbit ring inside form */}
          <div className="absolute -top-20 -right-20 w-40 h-40 border border-primary/5 rounded-full animate-spin-slow" />

          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            <div className="relative group">
              <motion.div
                className="absolute -inset-px rounded-xl bg-gradient-to-r from-primary to-accent-purple opacity-0 blur-sm"
                animate={focused === "name" ? { opacity: 0.3 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
              <input
                type="text"
                placeholder="Your Name"
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
                className="relative w-full px-5 py-4 rounded-xl bg-surface-light/50 border border-primary/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-all duration-300"
              />
            </div>
            <div className="relative group">
              <motion.div
                className="absolute -inset-px rounded-xl bg-gradient-to-r from-primary to-accent-purple opacity-0 blur-sm"
                animate={focused === "email" ? { opacity: 0.3 } : { opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
              <input
                type="email"
                placeholder="Your Email"
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                className="relative w-full px-5 py-4 rounded-xl bg-surface-light/50 border border-primary/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-all duration-300"
              />
            </div>
          </div>

          <div className="relative z-10">
            <motion.div
              className="absolute -inset-px rounded-xl bg-gradient-to-r from-primary to-accent-purple opacity-0 blur-sm"
              animate={focused === "subject" ? { opacity: 0.3 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <input
              type="text"
              placeholder="Subject"
              onFocus={() => setFocused("subject")}
              onBlur={() => setFocused(null)}
              className="relative w-full px-5 py-4 rounded-xl bg-surface-light/50 border border-primary/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-all duration-300"
            />
          </div>

          <div className="relative z-10">
            <motion.div
              className="absolute -inset-px rounded-xl bg-gradient-to-r from-primary to-accent-purple opacity-0 blur-sm"
              animate={focused === "message" ? { opacity: 0.3 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <textarea
              placeholder="Your Message"
              rows={6}
              onFocus={() => setFocused("message")}
              onBlur={() => setFocused(null)}
              className="relative w-full px-5 py-4 rounded-xl bg-surface-light/50 border border-primary/10 text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-all duration-300 resize-none"
            />
          </div>

          <motion.button
            type="submit"
            className="relative z-10 w-full py-4 rounded-xl font-medium text-white overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent-purple to-accent" />
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-accent via-primary to-accent-purple"
              initial={{ x: "-100%" }}
              whileHover={{ x: "0%" }}
              transition={{ duration: 0.5 }}
            />
            <span className="relative z-10 flex items-center justify-center gap-2">
              Send Transmission
              <motion.svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                whileHover={{ x: 5, y: -5 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </motion.svg>
            </span>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
