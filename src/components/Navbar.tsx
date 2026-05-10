"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const ease = [0.23, 1, 0.32, 1] as const;

const navLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#projects", label: "Projects" },
    { href: "#process", label: "Process" },
    { href: "#contact", label: "Contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ transform: "translateY(-100%)", opacity: 0 }}
                animate={{ transform: "translateY(0%)", opacity: 1 }}
                transition={{ duration: 0.6, ease }}
                className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 px-6"
            >
                <div
                    className="flex items-center gap-8 rounded-full px-5 py-3 w-max max-w-7xl"
                    style={{
                        transition:
                            "background 300ms cubic-bezier(0.23,1,0.32,1), box-shadow 300ms cubic-bezier(0.23,1,0.32,1), border-color 300ms cubic-bezier(0.23,1,0.32,1)",
                        background: scrolled
                            ? "rgba(9, 9, 11, 0.7)"
                            : "rgba(9, 9, 11, 0.4)",
                        backdropFilter: "blur(24px)",
                        WebkitBackdropFilter: "blur(24px)",
                        border: scrolled
                            ? "1px solid rgba(255, 255, 255, 0.08)"
                            : "1px solid rgba(255, 255, 255, 0.04)",
                        boxShadow: scrolled
                            ? "0 20px 40px -15px rgba(0, 0, 0, 0.5)"
                            : "none",
                    }}
                >
                    <motion.a
                        href="#"
                        className="flex items-center pressable"
                        whileHover={{ transform: "scale(1.03)" }}
                        transition={{ duration: 0.2, ease }}
                    >
                        <Image
                            src="/logo.png"
                            alt="Coms Advance Engineering"
                            width={140}
                            height={42}
                            className="h-8 w-auto brightness-110"
                            priority
                        />
                    </motion.a>

                    <div className="hidden md:flex items-center gap-7">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm text-foreground/50 relative group"
                                style={{
                                    transition:
                                        "color 200ms cubic-bezier(0.23,1,0.32,1)",
                                }}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.color =
                                        "var(--foreground)")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.color = "")
                                }
                            >
                                {link.label}
                                <span
                                    className="absolute -bottom-1 left-0 h-[1.5px] bg-accent"
                                    style={{
                                        width: "0%",
                                        transition:
                                            "width 250ms cubic-bezier(0.23,1,0.32,1)",
                                    }}
                                    ref={(el) => {
                                        if (!el) return;
                                        const parent = el.parentElement;
                                        parent?.addEventListener(
                                            "mouseenter",
                                            () => (el.style.width = "100%"),
                                        );
                                        parent?.addEventListener(
                                            "mouseleave",
                                            () => (el.style.width = "0%"),
                                        );
                                    }}
                                />
                            </a>
                        ))}
                        <motion.a
                            href="#contact"
                            className="group inline-flex items-center gap-2 pl-5 pr-1.5 py-1.5 rounded-full text-sm font-medium bg-accent text-zinc-950 pressable"
                            whileHover={{ transform: "scale(1.05)" }}
                            whileTap={{ transform: "scale(0.97)" }}
                            transition={{ duration: 0.2, ease }}
                        >
                            Start a Project
                            <span className="w-7 h-7 rounded-full bg-zinc-950/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px transition-transform duration-200">
                                <svg
                                    className="w-3.5 h-3.5"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2.5}
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                                    />
                                </svg>
                            </span>
                        </motion.a>
                    </div>

                    <button
                        className="md:hidden text-foreground pressable relative w-6 h-5"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <span
                            className="absolute left-0 w-full h-[1.5px] bg-current rounded-full"
                            style={{
                                transition:
                                    "top 300ms cubic-bezier(0.23,1,0.32,1), transform 300ms cubic-bezier(0.23,1,0.32,1)",
                                top: mobileOpen ? "9px" : "2px",
                                transform: mobileOpen
                                    ? "rotate(45deg)"
                                    : "rotate(0deg)",
                            }}
                        />
                        <span
                            className="absolute left-0 w-full h-[1.5px] bg-current rounded-full"
                            style={{
                                transition:
                                    "opacity 200ms cubic-bezier(0.23,1,0.32,1)",
                                top: "9px",
                                opacity: mobileOpen ? 0 : 1,
                            }}
                        />
                        <span
                            className="absolute left-0 w-full h-[1.5px] bg-current rounded-full"
                            style={{
                                transition:
                                    "top 300ms cubic-bezier(0.23,1,0.32,1), transform 300ms cubic-bezier(0.23,1,0.32,1)",
                                top: mobileOpen ? "9px" : "16px",
                                transform: mobileOpen
                                    ? "rotate(-45deg)"
                                    : "rotate(0deg)",
                            }}
                        />
                    </button>
                </div>
            </motion.nav>

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease }}
                        className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 md:hidden"
                        style={{
                            background: "rgba(9, 9, 11, 0.92)",
                            backdropFilter: "blur(40px)",
                            WebkitBackdropFilter: "blur(40px)",
                        }}
                    >
                        {navLinks.map((link, i) => (
                            <motion.a
                                key={link.href}
                                href={link.href}
                                className="text-3xl font-medium text-foreground pressable"
                                onClick={() => setMobileOpen(false)}
                                initial={{
                                    opacity: 0,
                                    transform: "translateY(48px)",
                                }}
                                animate={{
                                    opacity: 1,
                                    transform: "translateY(0px)",
                                }}
                                transition={{
                                    delay: 0.1 + i * 0.08,
                                    duration: 0.5,
                                    ease,
                                }}
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
