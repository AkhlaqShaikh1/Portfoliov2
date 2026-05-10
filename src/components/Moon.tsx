"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useEffect } from "react";

interface MoonProps {
    size?: number;
    className?: string;
    glowColor?: string;
    interactive?: boolean;
}

export default function Moon({
    size = 300,
    className = "",
    glowColor = "rgba(52, 211, 153, 0.2)",
    interactive = true,
}: MoonProps) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 50, damping: 20 };
    const rotateX = useSpring(
        useTransform(mouseY, [-500, 500], [8, -8]),
        springConfig,
    );
    const rotateY = useSpring(
        useTransform(mouseX, [-500, 500], [-8, 8]),
        springConfig,
    );
    const shadowX = useTransform(mouseX, [-500, 500], [20, -20]);
    const shadowY = useTransform(mouseY, [-500, 500], [20, -20]);

    useEffect(() => {
        if (!interactive) return;
        const handler = (e: MouseEvent) => {
            const cx = window.innerWidth / 2;
            const cy = window.innerHeight / 2;
            mouseX.set(e.clientX - cx);
            mouseY.set(e.clientY - cy);
        };
        window.addEventListener("mousemove", handler);
        return () => window.removeEventListener("mousemove", handler);
    }, [interactive, mouseX, mouseY]);

    return (
        <motion.div
            className={`relative ${className}`}
            style={{
                width: size,
                height: size,
                rotateX: interactive ? rotateX : 0,
                rotateY: interactive ? rotateY : 0,
                perspective: 1000,
            }}
        >
            {/* Outer glow rings */}
            <div
                className="absolute inset-0 rounded-full animate-ring-pulse"
                style={{
                    background: `radial-gradient(circle, transparent 45%, ${glowColor} 70%, transparent 75%)`,
                    transform: "scale(1.5)",
                }}
            />
            <div
                className="absolute inset-0 rounded-full animate-ring-pulse"
                style={{
                    background: `radial-gradient(circle, transparent 45%, ${glowColor.replace("0.3", "0.15")} 70%, transparent 75%)`,
                    transform: "scale(1.8)",
                    animationDelay: "2s",
                }}
            />

            {/* Moon body */}
            <motion.div
                className="absolute inset-0 rounded-full animate-moon-glow overflow-hidden"
                style={{
                    background: `radial-gradient(circle at 35% 35%, #e8e0f0, #c4b5d9 30%, #9b86b8 60%, #6b5585 85%, #3d2e54)`,
                    x: interactive ? shadowX : 0,
                    y: interactive ? shadowY : 0,
                }}
            >
                {/* Craters */}
                <div
                    className="crater"
                    style={{
                        top: "20%",
                        left: "25%",
                        width: "18%",
                        height: "18%",
                    }}
                />
                <div
                    className="crater"
                    style={{
                        top: "45%",
                        left: "55%",
                        width: "22%",
                        height: "22%",
                    }}
                />
                <div
                    className="crater"
                    style={{
                        top: "65%",
                        left: "20%",
                        width: "14%",
                        height: "14%",
                    }}
                />
                <div
                    className="crater"
                    style={{
                        top: "30%",
                        left: "60%",
                        width: "10%",
                        height: "10%",
                    }}
                />
                <div
                    className="crater"
                    style={{
                        top: "55%",
                        left: "35%",
                        width: "8%",
                        height: "8%",
                    }}
                />
                <div
                    className="crater"
                    style={{
                        top: "15%",
                        left: "45%",
                        width: "12%",
                        height: "12%",
                    }}
                />
                <div
                    className="crater"
                    style={{
                        top: "75%",
                        left: "55%",
                        width: "16%",
                        height: "16%",
                    }}
                />
                <div
                    className="crater"
                    style={{
                        top: "40%",
                        left: "15%",
                        width: "9%",
                        height: "9%",
                    }}
                />

                {/* Surface texture overlay */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle at 65% 65%, rgba(0,0,0,0.3) 0%, transparent 60%)",
                    }}
                />

                {/* Highlight */}
                <div
                    className="absolute inset-0 rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.15) 0%, transparent 40%)",
                    }}
                />
            </motion.div>
        </motion.div>
    );
}
