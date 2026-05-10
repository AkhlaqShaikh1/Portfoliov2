"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Moon from "./Moon";

const ease = [0.23, 1, 0.32, 1] as const;

type FormState = "idle" | "submitting" | "success" | "error";

export default function Contact() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const [focused, setFocused] = useState<string | null>(null);
    const [formState, setFormState] = useState<FormState>("idle");
    const [errors, setErrors] = useState<Record<string, string>>({});

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);

        const newErrors: Record<string, string> = {};
        if (!formData.get("name")) newErrors.name = "Name is required";
        const email = formData.get("email") as string;
        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Enter a valid email";
        }
        if (!formData.get("message")) newErrors.message = "Message is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setFormState("error");
            return;
        }

        setErrors({});
        setFormState("submitting");

        setTimeout(() => {
            setFormState("success");
        }, 2000);
    };

    const inputClasses = (field: string) =>
        `relative w-full px-5 py-4 rounded-xl bg-surface-light/50 border ${
            errors[field] ? "border-red-400/50" : "border-white/[0.06]"
        } text-foreground placeholder:text-foreground/25 focus:outline-none focus:border-accent/40`;

    return (
        <section id="contact" className="relative py-32">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
            <div className="absolute inset-0 nebula-bg opacity-40" />

            <div className="absolute left-[-5%] bottom-[10%] hidden xl:block opacity-20">
                <Moon
                    size={180}
                    glowColor="rgba(52, 211, 153, 0.1)"
                    interactive={false}
                />
            </div>

            <div ref={ref} className="max-w-4xl mx-auto px-6 relative z-10">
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
                        Contact
                    </span>
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                        Ready to <span className="text-accent">Launch?</span>
                    </h2>
                    <p className="text-foreground/50 text-lg max-w-2xl leading-relaxed">
                        Let&apos;s discuss your next mission. Send us a
                        transmission and we&apos;ll get back to you at the speed
                        of light.
                    </p>
                </motion.div>

                <motion.div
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
                    transition={{ duration: 0.6, delay: 0.15, ease }}
                >
                    {/* Double-Bezel Outer Shell */}
                    <div className="bg-white/[0.02] ring-1 ring-white/[0.05] p-2 rounded-[2rem]">
                        {/* Inner Core */}
                        <div className="bg-surface/80 rounded-[calc(2rem-8px)] shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] p-8 md:p-12 relative overflow-hidden">
                            <div className="absolute -top-20 -right-20 w-40 h-40 border border-accent/[0.03] rounded-full animate-spin-slow" />

                            <AnimatePresence mode="wait">
                                {formState === "success" ? (
                                    <motion.div
                                        key="success"
                                        initial={{
                                            opacity: 0,
                                            transform: "scale(0.95)",
                                        }}
                                        animate={{
                                            opacity: 1,
                                            transform: "scale(1)",
                                        }}
                                        exit={{
                                            opacity: 0,
                                            transform: "scale(0.95)",
                                        }}
                                        transition={{ duration: 0.4, ease }}
                                        className="text-center py-16 relative z-10"
                                    >
                                        <div className="w-16 h-16 rounded-full bg-accent/10 ring-1 ring-accent/20 flex items-center justify-center mx-auto mb-6">
                                            <svg
                                                className="w-7 h-7 text-accent"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    d="M4.5 12.75l6 6 9-13.5"
                                                />
                                            </svg>
                                        </div>
                                        <h3
                                            className="text-2xl font-bold mb-3"
                                            style={{
                                                fontFamily:
                                                    "var(--font-space-grotesk)",
                                            }}
                                        >
                                            Transmission Sent
                                        </h3>
                                        <p className="text-foreground/40 mb-8">
                                            We&apos;ll get back to you at the
                                            speed of light.
                                        </p>
                                        <button
                                            onClick={() => setFormState("idle")}
                                            className="text-sm text-accent/70 hover:text-accent"
                                            style={{
                                                transition:
                                                    "color 200ms cubic-bezier(0.23,1,0.32,1)",
                                            }}
                                        >
                                            Send another message
                                        </button>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                        className="space-y-5 relative z-10"
                                        onSubmit={handleSubmit}
                                        noValidate
                                    >
                                        <div className="grid md:grid-cols-2 gap-5">
                                            <div className="space-y-1.5">
                                                <label
                                                    htmlFor="contact-name"
                                                    className="block text-sm font-medium text-foreground/60"
                                                >
                                                    Name
                                                </label>
                                                <div className="relative">
                                                    <motion.div
                                                        className="absolute -inset-px rounded-xl bg-accent/20 opacity-0 blur-sm pointer-events-none"
                                                        animate={
                                                            focused === "name"
                                                                ? {
                                                                      opacity: 0.3,
                                                                  }
                                                                : { opacity: 0 }
                                                        }
                                                        transition={{
                                                            duration: 0.3,
                                                        }}
                                                    />
                                                    <input
                                                        id="contact-name"
                                                        name="name"
                                                        type="text"
                                                        placeholder="Your name"
                                                        onFocus={() =>
                                                            setFocused("name")
                                                        }
                                                        onBlur={() =>
                                                            setFocused(null)
                                                        }
                                                        onChange={() =>
                                                            errors.name &&
                                                            setErrors((p) => {
                                                                const {
                                                                    name: _,
                                                                    ...rest
                                                                } = p;
                                                                return rest;
                                                            })
                                                        }
                                                        className={inputClasses(
                                                            "name",
                                                        )}
                                                        style={{
                                                            transition:
                                                                "border-color 200ms cubic-bezier(0.23,1,0.32,1)",
                                                        }}
                                                    />
                                                </div>
                                                {errors.name && (
                                                    <p className="text-xs text-red-400/80">
                                                        {errors.name}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="space-y-1.5">
                                                <label
                                                    htmlFor="contact-email"
                                                    className="block text-sm font-medium text-foreground/60"
                                                >
                                                    Email
                                                </label>
                                                <div className="relative">
                                                    <motion.div
                                                        className="absolute -inset-px rounded-xl bg-accent/20 opacity-0 blur-sm pointer-events-none"
                                                        animate={
                                                            focused === "email"
                                                                ? {
                                                                      opacity: 0.3,
                                                                  }
                                                                : { opacity: 0 }
                                                        }
                                                        transition={{
                                                            duration: 0.3,
                                                        }}
                                                    />
                                                    <input
                                                        id="contact-email"
                                                        name="email"
                                                        type="email"
                                                        placeholder="you@company.com"
                                                        onFocus={() =>
                                                            setFocused("email")
                                                        }
                                                        onBlur={() =>
                                                            setFocused(null)
                                                        }
                                                        onChange={() =>
                                                            errors.email &&
                                                            setErrors((p) => {
                                                                const {
                                                                    email: _,
                                                                    ...rest
                                                                } = p;
                                                                return rest;
                                                            })
                                                        }
                                                        className={inputClasses(
                                                            "email",
                                                        )}
                                                        style={{
                                                            transition:
                                                                "border-color 200ms cubic-bezier(0.23,1,0.32,1)",
                                                        }}
                                                    />
                                                </div>
                                                {errors.email && (
                                                    <p className="text-xs text-red-400/80">
                                                        {errors.email}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="space-y-1.5">
                                            <label
                                                htmlFor="contact-subject"
                                                className="block text-sm font-medium text-foreground/60"
                                            >
                                                Subject
                                            </label>
                                            <div className="relative">
                                                <motion.div
                                                    className="absolute -inset-px rounded-xl bg-accent/20 opacity-0 blur-sm pointer-events-none"
                                                    animate={
                                                        focused === "subject"
                                                            ? { opacity: 0.3 }
                                                            : { opacity: 0 }
                                                    }
                                                    transition={{
                                                        duration: 0.3,
                                                    }}
                                                />
                                                <input
                                                    id="contact-subject"
                                                    name="subject"
                                                    type="text"
                                                    placeholder="What is this about?"
                                                    onFocus={() =>
                                                        setFocused("subject")
                                                    }
                                                    onBlur={() =>
                                                        setFocused(null)
                                                    }
                                                    className={inputClasses(
                                                        "subject",
                                                    )}
                                                    style={{
                                                        transition:
                                                            "border-color 200ms cubic-bezier(0.23,1,0.32,1)",
                                                    }}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-1.5">
                                            <label
                                                htmlFor="contact-message"
                                                className="block text-sm font-medium text-foreground/60"
                                            >
                                                Message
                                            </label>
                                            <div className="relative">
                                                <motion.div
                                                    className="absolute -inset-px rounded-xl bg-accent/20 opacity-0 blur-sm pointer-events-none"
                                                    animate={
                                                        focused === "message"
                                                            ? { opacity: 0.3 }
                                                            : { opacity: 0 }
                                                    }
                                                    transition={{
                                                        duration: 0.3,
                                                    }}
                                                />
                                                <textarea
                                                    id="contact-message"
                                                    name="message"
                                                    placeholder="Tell us about your project..."
                                                    rows={6}
                                                    onFocus={() =>
                                                        setFocused("message")
                                                    }
                                                    onBlur={() =>
                                                        setFocused(null)
                                                    }
                                                    onChange={() =>
                                                        errors.message &&
                                                        setErrors((p) => {
                                                            const {
                                                                message: _,
                                                                ...rest
                                                            } = p;
                                                            return rest;
                                                        })
                                                    }
                                                    className={`${inputClasses("message")} resize-none`}
                                                    style={{
                                                        transition:
                                                            "border-color 200ms cubic-bezier(0.23,1,0.32,1)",
                                                    }}
                                                />
                                            </div>
                                            {errors.message && (
                                                <p className="text-xs text-red-400/80">
                                                    {errors.message}
                                                </p>
                                            )}
                                        </div>

                                        <motion.button
                                            type="submit"
                                            disabled={
                                                formState === "submitting"
                                            }
                                            className="group inline-flex items-center gap-3 pl-7 pr-2 py-2.5 rounded-full font-medium bg-accent text-zinc-950 pressable disabled:opacity-60 disabled:cursor-not-allowed"
                                            whileHover={
                                                formState !== "submitting"
                                                    ? {
                                                          transform:
                                                              "scale(1.03)",
                                                      }
                                                    : {}
                                            }
                                            whileTap={
                                                formState !== "submitting"
                                                    ? {
                                                          transform:
                                                              "scale(0.97)",
                                                      }
                                                    : {}
                                            }
                                            transition={{
                                                duration: 0.16,
                                                ease,
                                            }}
                                        >
                                            {formState === "submitting" ? (
                                                <>
                                                    <svg
                                                        className="animate-spin w-4 h-4"
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                    >
                                                        <circle
                                                            className="opacity-25"
                                                            cx="12"
                                                            cy="12"
                                                            r="10"
                                                            stroke="currentColor"
                                                            strokeWidth="4"
                                                        />
                                                        <path
                                                            className="opacity-75"
                                                            fill="currentColor"
                                                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                                        />
                                                    </svg>
                                                    Sending...
                                                    <span className="w-9 h-9 rounded-full bg-zinc-950/10 flex items-center justify-center">
                                                        <svg
                                                            className="animate-spin w-4 h-4"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                        >
                                                            <circle
                                                                className="opacity-25"
                                                                cx="12"
                                                                cy="12"
                                                                r="10"
                                                                stroke="currentColor"
                                                                strokeWidth="4"
                                                            />
                                                            <path
                                                                className="opacity-75"
                                                                fill="currentColor"
                                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                                                            />
                                                        </svg>
                                                    </span>
                                                </>
                                            ) : (
                                                <>
                                                    Send Transmission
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
                                                                d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                                                            />
                                                        </svg>
                                                    </span>
                                                </>
                                            )}
                                        </motion.button>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
