"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timelineEvents = [
    { year: "1872", title: "O PIONEIRISMO", desc: "A primeira partida internacional da história." },
    { year: "1966", title: "A GLÓRIA", desc: "A taça é levantada em casa, em Wembley." },
    { year: "1996", title: "O RETORNO", desc: "A Eurocopa onde o futebol voltou para casa." },
    { year: "Eterno", title: "THE LIONS", desc: "Uma paixão que transcende gerações." },
];

export default function History() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const lines = gsap.utils.toArray(".history-line");
            lines.forEach((line: any, i) => {
                gsap.fromTo(
                    line,
                    { opacity: 0, x: i % 2 === 0 ? -150 : 150, rotationX: 25 },
                    {
                        opacity: 1,
                        x: 0,
                        rotationX: 0,
                        duration: 1.5,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: line,
                            start: "top 85%",
                            end: "top 40%",
                            scrub: 1.5,
                        },
                    }
                );
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="w-full mx-auto px-6 py-64 z-20 pointer-events-none mix-blend-difference-text">

            <div className="flex justify-center mb-40 mix-blend-overlay">
                <span className="text-eng-white text-2xl md:text-3xl font-light tracking-[0.5em] uppercase border-b border-eng-white/20 pb-4 text-center">
                    História Escrita em Ouro
                </span>
            </div>

            <div className="flex flex-col gap-32 max-w-7xl mx-auto">
                {timelineEvents.map((ev, i) => (
                    <div
                        key={ev.year}
                        className={`history-line flex flex-col w-full ${i % 2 === 0 ? "items-start text-left" : "items-end text-right"} pointer-events-auto cursor-default`}
                    >
                        <h2 className="text-[15vw] md:text-[12vw] font-black leading-[0.75] uppercase tracking-tighter text-outline-massive hover-ghost select-none">
                            {ev.year}
                        </h2>

                        <div className={`flex flex-col ${i % 2 === 0 ? "items-start" : "items-end"} mt-8 mix-blend-screen max-w-2xl`}>
                            <h3 className="text-4xl md:text-7xl font-black uppercase text-eng-red tracking-tight glow-text-red">
                                {ev.title}
                            </h3>
                            <p className="text-xl md:text-2xl text-eng-white/80 font-light mt-4">
                                {ev.desc}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
