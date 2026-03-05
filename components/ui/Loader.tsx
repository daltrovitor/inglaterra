"use client";

import { useProgress } from "@react-three/drei";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export function Loader({
    isReplaying,
    onReplayFinished,
    onLoadComplete
}: {
    isReplaying?: boolean;
    onReplayFinished?: () => void;
    onLoadComplete?: () => void;
}) {
    const { progress, active } = useProgress();
    const [isFinished, setIsFinished] = useState(false);
    const [displayProgress, setDisplayProgress] = useState(0);
    const [startTime, setStartTime] = useState(Date.now());
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isReplaying) {
            setIsFinished(false);
            setDisplayProgress(0);
            setStartTime(Date.now());
        }
    }, [isReplaying]);

    useEffect(() => {
        const minDisplayTime = 4000;
        const interval = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const timeProgress = (elapsed / minDisplayTime) * 100;

            if (isReplaying) {
                const nextProgress = Math.min(timeProgress, 100);
                setDisplayProgress(nextProgress);
                if (elapsed >= minDisplayTime) {
                    finishLoading();
                    clearInterval(interval);
                    onReplayFinished?.();
                }
            } else {
                const P = progress > 0 ? progress : timeProgress;
                const nextProgress = Math.min(timeProgress, P);
                setDisplayProgress(nextProgress);
                if (elapsed >= minDisplayTime && progress === 100 && !active) {
                    finishLoading();
                    clearInterval(interval);
                    onLoadComplete?.();
                }
            }
        }, 50);
        return () => clearInterval(interval);
    }, [progress, active, isReplaying, startTime, onReplayFinished, onLoadComplete]);

    const finishLoading = () => {
        if (!containerRef.current) return;
        gsap.to(containerRef.current, {
            y: "-100%",
            duration: 1.4,
            ease: "expo.inOut",
            onComplete: () => setIsFinished(true)
        });
    };

    if (isFinished && !isReplaying) return null;
    if (isFinished && isReplaying) return null;

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] bg-eng-navy flex flex-col justify-between overflow-hidden">

            {/* Decorative top line */}
            <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-eng-gold to-transparent" />

            {/* Center Content */}
            <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-8">

                {/* Three Lions Crest Text */}
                <div className="relative">
                    {/* Glow behind */}
                    <div className="absolute inset-0 blur-[60px] bg-eng-gold/10 rounded-full scale-150" />

                    <div className="relative glass border-glow-gold rounded-2xl p-10 md:p-16">
                        <div className="flex items-center gap-6 mb-6">
                            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-eng-gold" />
                            <span className="text-eng-gold text-sm font-medium tracking-[0.4em] uppercase">The Football Association</span>
                            <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-eng-gold" />
                        </div>

                        <h1 className="text-eng-white text-6xl md:text-9xl font-black tracking-tighter uppercase leading-none text-center">
                            <span className="text-shimmer">THREE</span>
                            <br />
                            <span className="text-eng-red">LIONS</span>
                        </h1>

                        <div className="flex items-center gap-4 mt-6 justify-center">
                            <div className="w-8 h-8 rounded-full border border-eng-gold/30 flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-eng-gold animate-pulse" />
                            </div>
                            <span className="text-eng-silver text-xs tracking-[0.3em] uppercase">Est. 1863</span>
                            <div className="w-8 h-8 rounded-full border border-eng-gold/30 flex items-center justify-center">
                                <div className="w-2 h-2 rounded-full bg-eng-red animate-pulse" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Progress */}
                <div className="mt-16 w-full max-w-lg">
                    <div className="flex justify-between text-eng-silver text-sm font-medium uppercase tracking-widest mb-3">
                        <span className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-eng-gold animate-pulse" />
                            {isReplaying ? "Replay..." : "Loading experience"}
                        </span>
                        <span className="text-eng-gold font-bold">{Math.round(displayProgress)}%</span>
                    </div>

                    <div className="h-[3px] w-full bg-eng-midnight rounded-full overflow-hidden">
                        <div
                            className="h-full rounded-full transition-all duration-[50ms] ease-linear"
                            style={{
                                width: `${displayProgress}%`,
                                background: `linear-gradient(90deg, #CF081F, #C9A94E)`,
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="w-full flex justify-between items-center px-8 md:px-12 py-4 border-t border-eng-gold/10">
                <p className="text-eng-silver/50 text-xs font-medium uppercase tracking-[0.3em]">
                    England Football
                </p>
                <div className="flex gap-2 items-center">
                    <div className="w-3 h-3 rounded-full bg-eng-white/80" />
                    <div className="w-3 h-3 rounded-full bg-eng-red" />
                    <div className="w-3 h-3 rounded-full bg-eng-navy border border-eng-white/20" />
                </div>
                <p className="text-eng-silver/50 text-xs font-medium uppercase tracking-[0.3em]">
                    Wembley
                </p>
            </div>
        </div>
    );
}
