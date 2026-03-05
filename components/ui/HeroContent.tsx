"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HeroContent({
    replayKey,
    isLoaded,
    isReplaying
}: {
    replayKey: number;
    isLoaded: boolean;
    isReplaying: boolean;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (!isLoaded || isReplaying) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".hero-text-anim",
                { opacity: 0, scale: 0.8, y: 100, rotationX: 45 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    rotationX: 0,
                    duration: 3,
                    ease: "power4.out",
                    stagger: 0.2,
                    delay: 0.5
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, [replayKey, isLoaded, isReplaying]);

    return (
        <div ref={containerRef} className="w-full h-full flex flex-col justify-center items-center px-4 z-10 pointer-events-none mix-blend-difference-text relative perspective-1000">

            <div className="absolute top-[20%] w-full flex justify-center hero-text-anim opacity-0">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-[1px] bg-eng-white/50" />
                    <span className="text-eng-white text-sm font-black tracking-[0.5em] uppercase">1863</span>
                    <div className="w-16 h-[1px] bg-eng-white/50" />
                </div>
            </div>

            <h1 ref={textRef} className="flex flex-col items-center leading-[0.7] transform-style-3d">
                <span className="hero-text-anim opacity-0 text-[15vw] font-black uppercase tracking-tighter text-outline-massive">
                    THREE
                </span>
                <span className="hero-text-anim opacity-0 text-[18vw] font-black uppercase tracking-tighter text-eng-white glow-text-red">
                    LIONS
                </span>
            </h1>

            <div className="absolute bottom-[10%] w-full flex justify-center hero-text-anim opacity-0">
                <p className="text-eng-white text-lg font-light tracking-[0.3em] uppercase w-1/3 text-center mix-blend-overlay">
                    O Futebol Retorna ao Seo Único e Verdadeiro Berço
                </p>
            </div>

        </div>
    );
}
