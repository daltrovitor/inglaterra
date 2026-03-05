"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Data = [
    { val: "1", label: "Copa" },
    { val: "2", label: "Finais Euro" },
    { val: "116", label: "Estádios" },
];

export default function Statistics() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const nums = gsap.utils.toArray(".stat-num");
            nums.forEach((num: any) => {
                gsap.fromTo(
                    num,
                    { textContent: "0", opacity: 0, scale: 0.5 },
                    {
                        textContent: num.getAttribute("data-target"),
                        opacity: 1,
                        scale: 1,
                        duration: 3,
                        ease: "expo.out",
                        snap: { textContent: 1 },
                        scrollTrigger: {
                            trigger: num,
                            start: "top 85%",
                            scrub: 2,
                        },
                    }
                );
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="w-full relative py-64 pointer-events-none mix-blend-difference-text z-20">

            <div className="absolute inset-0 bg-transparent flex flex-col items-center justify-center opacity-[0.06] select-none pointer-events-none">
                <h2 className="text-[35vw] font-black text-eng-white uppercase leading-[0.8] tracking-tighter">DATA</h2>
                <h2 className="text-[35vw] font-black text-eng-red uppercase leading-[0.8] tracking-tighter">GLORY</h2>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 flex flex-col gap-40 w-full pt-20">
                {Data.map((stat, i) => (
                    <div key={i} className="flex justify-between items-end border-b-2 border-eng-white/20 pb-6 w-[80%] mx-auto mix-blend-overlay hover-ghost pointer-events-auto">

                        <span className="text-3xl md:text-5xl lg:text-7xl font-light uppercase tracking-[0.5em] text-eng-white pb-4 w-1/2">
                            {stat.label}
                        </span>

                        <div className="flex-1 text-right">
                            <span
                                className="stat-num text-8xl md:text-[18vw] font-black text-eng-red tracking-tighter leading-[0.75] glow-text-red select-none block text-right"
                                data-target={stat.val}
                            >
                                0
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Added a subtle glow behind stats */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[1000px] max-h-[1000px] bg-eng-red/5 blur-[200px] rounded-full pointer-events-none -z-10" />

        </div>
    );
}
