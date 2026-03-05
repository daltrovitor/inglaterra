"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FinalFooter() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                textRef.current,
                { opacity: 0, scale: 0.8, y: 100 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 2,
                    ease: "expo.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 60%",
                    },
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <footer ref={containerRef} className="w-full relative py-64 mt-32 overflow-hidden pointer-events-auto mix-blend-difference-text pb-0">

            {/* Huge gradient fade out */}
            <div className="absolute top-0 w-full h-full bg-gradient-to-t from-[#040B16] flex items-end opacity-90 pointer-events-none" />

            <div className="relative z-10 w-full flex flex-col items-center justify-center text-center pb-32">

                <h2 ref={textRef} className="text-[12vw] font-black uppercase text-outline-massive leading-[0.8] mb-16 glow-text-gold hover-ghost cursor-default">
                    WEMBLEY<br />
                    <span className="text-[14vw] text-eng-red opacity-80 glow-text-red">CALLS</span>
                </h2>

                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="relative group mt-16 px-16 py-6 overflow-hidden rounded-full border border-eng-white/20 hover:border-eng-gold/80 transition-all duration-500 hover:scale-105"
                >
                    <div className="absolute inset-0 bg-eng-gold/10 transform rotate-45 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out z-0" />
                    <span className="relative z-10 text-xl font-light tracking-[0.4em] uppercase text-eng-white group-hover:text-eng-gold transition-colors duration-500 shadow-[0_4px_30px_rgba(201,169,78,0)] group-hover:shadow-[0_4px_30px_rgba(201,169,78,0.5)]">
                        VOLTAR AO INÍCIO
                    </span>
                </button>
            </div>

            {/* Footer bottom bar */}
            <div className="relative w-full border-t border-eng-white/10 py-8 px-12 flex justify-between items-center z-10 flex-col md:flex-row gap-8 bg-[#040B16]/80 backdrop-blur-3xl">
                <span className="text-eng-white/40 text-sm tracking-[0.5em] uppercase font-light">© {new Date().getFullYear()} FA</span>

                <div className="flex gap-6 items-center">
                    <div className="w-2 h-2 rounded-full bg-eng-white/20" />
                    <div className="w-2 h-2 rounded-full bg-eng-red/60 animate-pulse" />
                    <div className="w-2 h-2 rounded-full bg-eng-gold/80" />
                </div>

                <span className="text-eng-white/40 text-sm tracking-[0.5em] uppercase font-light">LIONS</span>
            </div>
        </footer>
    );
}
