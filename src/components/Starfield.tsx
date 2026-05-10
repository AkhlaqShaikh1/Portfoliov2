"use client";

import { useEffect, useRef } from "react";

interface Star {
    x: number;
    y: number;
    z: number;
    size: number;
    brightness: number;
    twinkleSpeed: number;
    twinkleOffset: number;
}

interface Meteor {
    x: number;
    y: number;
    speed: number;
    length: number;
    opacity: number;
    active: boolean;
}

export default function Starfield() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: 0, y: 0 });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animationId: number;
        let stars: Star[] = [];
        let meteors: Meteor[] = [];
        let time = 0;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const createStars = () => {
            stars = Array.from({ length: 600 }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                z: Math.random() * 3 + 0.5,
                size: Math.random() * 2,
                brightness: Math.random(),
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinkleOffset: Math.random() * Math.PI * 2,
            }));
        };

        const spawnMeteor = () => {
            if (Math.random() > 0.003) return;
            meteors.push({
                x: Math.random() * canvas.width + 200,
                y: -20,
                speed: Math.random() * 8 + 6,
                length: Math.random() * 80 + 40,
                opacity: 1,
                active: true,
            });
        };

        const onMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };

        const animate = () => {
            time += 1;
            ctx.fillStyle = "rgba(9, 9, 11, 0.3)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            const mx = (mouseRef.current.x / canvas.width - 0.5) * 2;
            const my = (mouseRef.current.y / canvas.height - 0.5) * 2;

            for (const star of stars) {
                const parallaxX = mx * star.z * 8;
                const parallaxY = my * star.z * 8;
                const drawX = star.x + parallaxX;
                const drawY = star.y + parallaxY;

                const twinkle =
                    Math.sin(time * star.twinkleSpeed + star.twinkleOffset) *
                        0.5 +
                    0.5;
                const alpha = star.brightness * 0.4 + twinkle * 0.6;

                ctx.beginPath();
                ctx.arc(drawX, drawY, star.size, 0, Math.PI * 2);

                const hue =
                    star.brightness > 0.7
                        ? 160
                        : star.brightness > 0.4
                          ? 40
                          : 200;
                ctx.fillStyle = `hsla(${hue}, 30%, 85%, ${alpha})`;
                ctx.fill();

                if (star.size > 1.3 && twinkle > 0.8) {
                    ctx.beginPath();
                    ctx.moveTo(drawX - star.size * 3, drawY);
                    ctx.lineTo(drawX + star.size * 3, drawY);
                    ctx.moveTo(drawX, drawY - star.size * 3);
                    ctx.lineTo(drawX, drawY + star.size * 3);
                    ctx.strokeStyle = `hsla(${hue}, 40%, 90%, ${alpha * 0.3})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }

            spawnMeteor();
            for (const meteor of meteors) {
                if (!meteor.active) continue;
                meteor.x -= meteor.speed * 0.7;
                meteor.y += meteor.speed;
                meteor.opacity -= 0.008;
                if (meteor.opacity <= 0) {
                    meteor.active = false;
                    continue;
                }

                const grad = ctx.createLinearGradient(
                    meteor.x,
                    meteor.y,
                    meteor.x + meteor.length * 0.7,
                    meteor.y - meteor.length,
                );
                grad.addColorStop(0, `rgba(52, 211, 153, ${meteor.opacity})`);
                grad.addColorStop(
                    0.4,
                    `rgba(110, 231, 183, ${meteor.opacity * 0.6})`,
                );
                grad.addColorStop(1, `rgba(110, 231, 183, 0)`);

                ctx.beginPath();
                ctx.moveTo(meteor.x, meteor.y);
                ctx.lineTo(
                    meteor.x + meteor.length * 0.7,
                    meteor.y - meteor.length,
                );
                ctx.strokeStyle = grad;
                ctx.lineWidth = 2;
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(meteor.x, meteor.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(228, 228, 231, ${meteor.opacity})`;
                ctx.fill();
            }

            meteors = meteors.filter((m) => m.active);
            animationId = requestAnimationFrame(animate);
        };

        const handleResize = () => {
            resize();
            createStars();
        };

        resize();
        createStars();
        animate();

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", onMouseMove);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", onMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0 }}
        />
    );
}
