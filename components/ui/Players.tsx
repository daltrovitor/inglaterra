"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Roster = [
    { name: "BOBBY CHARLTON", num: "9", role: "Meio-campista Lendário", years: "1958-1970" },
    { name: "BOBBY MOORE", num: "6", role: "Capitão do Título Mundial", years: "1962-1973" },
    { name: "WAYNE ROONEY", num: "10", role: "Artilheiro Incansável", years: "2003-2018" },
    { name: "HARRY KANE", num: "9", role: "Máquina de Gols", years: "2015-Presente" },
    { name: "DAVID BECKHAM", num: "7", role: "Mestre das Bolas Paradas", years: "1996-2009" },
];

export default function Players() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const players = gsap.utils.toArray(".player-card");
            players.forEach((player: any, i) => {
                gsap.fromTo(
                    player,
                    { opacity: 0, scale: 0.8, y: 100 },
                    {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        duration: 1.5,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: player,
                            start: "top 85%",
                            end: "top 40%",
                            scrub: 1,
                        },
                    }
                );
            });

            // Subtle floating animation for the cards
            players.forEach((player: any, i) => {
                gsap.to(player, {
                    y: "+=15",
                    duration: 2 + Math.random() * 2,
                    yoyo: true,
                    repeat: -1,
                    ease: "sine.inOut",
                    delay: Math.random() * 2
                });
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="w-full max-w-7xl mx-auto py-56 px-6 pointer-events-none relative z-20">

            <div className="flex flex-col items-center justify-center mb-32 mix-blend-overlay">
                <span className="text-eng-white text-3xl font-light tracking-[0.8em] uppercase mb-4 text-center">Eternos Leões</span>
                <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-eng-gold to-transparent" />
            </div>

            <div className="flex flex-col gap-24">
                {Roster.map((player, idx) => (
                    <div
                        key={idx}
                        className={`player-card flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full pointer-events-auto hover-ghost bg-[#040B16]/30 backdrop-blur-sm p-8 md:p-12 rounded-3xl border border-eng-white/5 hover:border-eng-gold/30 hover:bg-[#040B16]/50 transition-colors duration-500
                        ${idx % 2 !== 0 ? "md:flex-row-reverse text-right" : "text-left"}`}
                    >
                        {/* Number Display */}
                        <div className="relative flex-shrink-0 flex items-center justify-center w-32 h-32 md:w-48 md:h-48 rounded-full border border-eng-white/10 overflow-hidden group">
                            <div className="absolute inset-0 bg-eng-red/10 group-hover:bg-eng-red/20 transition-colors duration-500" />
                            <span className="text-6xl md:text-8xl font-black italic uppercase text-eng-red glow-text-red mix-blend-screen -skew-x-12 group-hover:scale-110 transition-transform duration-500">
                                {player.num}
                            </span>
                        </div>

                        {/* Info Display */}
                        <div className={`flex flex-col flex-1 ${idx % 2 !== 0 ? "items-end" : "items-start"}`}>
                            <span className="text-eng-gold font-light tracking-[0.4em] uppercase text-sm md:text-base mb-2 px-4 py-1 border border-eng-gold/20 rounded-full bg-eng-gold/5">
                                {player.years}
                            </span>

                            <h3 className="text-4xl md:text-6xl lg:text-[5vw] font-black leading-[0.85] uppercase tracking-tighter text-eng-white mix-blend-difference-text mb-4">
                                {player.name}
                            </h3>

                            <div className="flex items-center gap-4 opacity-70 w-full">
                                {idx % 2 !== 0 && <div className="h-[1px] flex-1 bg-gradient-to-l from-eng-white/30 to-transparent" />}
                                <p className="text-lg md:text-2xl text-eng-white/90 font-light tracking-wide italic">
                                    {player.role}
                                </p>
                                {idx % 2 === 0 && <div className="h-[1px] flex-1 bg-gradient-to-r from-eng-white/30 to-transparent" />}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
