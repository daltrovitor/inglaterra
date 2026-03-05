"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Pause } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface CinematicControlsProps {
    onReplay: () => void;
    onCinematicStart?: () => void;
}

export default function CinematicControls({ onReplay, onCinematicStart }: CinematicControlsProps) {
    const [isAutoScrolling, setIsAutoScrolling] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);
    const autoScrollRef = useRef<{ kill: () => void } | null>(null);
    const btnRef = useRef<HTMLDivElement>(null);
    const pulseRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (btnRef.current) {
            gsap.fromTo(
                btnRef.current,
                { opacity: 0, scale: 0.5, y: -30 },
                { opacity: 1, scale: 1, y: 0, duration: 1.5, ease: "elastic.out(1, 0.4)", delay: 6.5 }
            );
        }
        if (pulseRef.current) {
            gsap.to(pulseRef.current, {
                scale: 1.5,
                opacity: 0,
                duration: 2.5,
                repeat: -1,
                ease: "power1.out",
                delay: 7,
            });
        }
    }, []);

    const startCinematicScroll = useCallback(() => {
        setIsAutoScrolling(true);
        const totalScrollHeight = document.body.scrollHeight - window.innerHeight;
        const scrollObj = { y: 0 };

        const tween = gsap.to(scrollObj, {
            y: totalScrollHeight,
            duration: 35, // Slower, more majestic pace
            ease: "none",
            onUpdate: () => {
                window.scrollTo({ top: scrollObj.y });
            },
            onComplete: () => {
                setIsAutoScrolling(false);
                autoScrollRef.current = null;
                document.body.style.cursor = "auto";
            },
        });

        autoScrollRef.current = { kill: () => tween.kill() };
    }, []);

    const startCinematicMode = useCallback(() => {
        document.body.style.cursor = "none";
        window.scrollTo({ top: 0 });
        onReplay();
        onCinematicStart?.();
        setTimeout(() => {
            startCinematicScroll();
        }, 5800);
    }, [onReplay, onCinematicStart, startCinematicScroll]);

    const stopCinematicScroll = useCallback(() => {
        document.body.style.cursor = "auto";
        if (autoScrollRef.current) {
            autoScrollRef.current.kill();
            autoScrollRef.current = null;
        }
        setIsAutoScrolling(false);
    }, []);

    return (
        <div
            ref={btnRef}
            className="fixed top-8 right-8 z-[90] flex items-center gap-6 opacity-0"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
        >
            {/* Elegant Tooltip */}
            <div
                className={`absolute right-full mr-5 top-1/2 -translate-y-1/2 whitespace-nowrap px-6 py-3 glass rounded-full border-glow-gold text-eng-gold text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500 shadow-xl backdrop-blur-md ${showTooltip ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8 pointer-events-none"
                    }`}
            >
                {isAutoScrolling ? "PAUSAR A EXPERIÊNCIA" : "MODO CINEMÁTICO"}
            </div>

            {/* Regal Button */}
            <button
                onClick={isAutoScrolling ? stopCinematicScroll : startCinematicMode}
                className="group relative w-20 h-20 flex items-center justify-center rounded-full glass border-glow-gold shadow-[0_0_40px_rgba(201,169,78,0.3)] hover:shadow-[0_0_60px_rgba(201,169,78,0.5)] transition-all duration-500 hover:scale-110 active:scale-95 bg-eng-navy/80"
            >
                {/* Grand radial pulse outline */}
                <div ref={pulseRef} className="absolute inset-[-4px] rounded-full border border-eng-gold/60 pointer-events-none" />

                {/* Inner ring */}
                <div className="absolute inset-2 rounded-full border border-eng-white/10 group-hover:border-eng-red/40 transition-colors duration-500" />

                {/* Icon */}
                <div className="relative z-10 flex items-center justify-center text-eng-gold group-hover:text-eng-white transition-colors duration-300">
                    {isAutoScrolling ? (
                        <Pause className="w-8 h-8 md:w-10 md:h-10" strokeWidth={1.5} />
                    ) : (
                        <Play className="w-8 h-8 md:w-10 md:h-10 ml-2" strokeWidth={1.5} />
                    )}
                </div>
            </button>
        </div>
    );
}
