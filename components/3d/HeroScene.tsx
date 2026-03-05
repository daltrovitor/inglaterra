"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useEffect } from "react";
import { SoccerBall } from "./Ball";
import { Lights } from "./Lights";
import { EnergyParticles } from "./Particles";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Loader } from "../ui/Loader";

gsap.registerPlugin(ScrollTrigger);

function SceneContent() {
    const groupRef = useRef<THREE.Group>(null!);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        const scroll = window.scrollY / (document.body.scrollHeight - window.innerHeight);

        // Immerse the camera deep into the scene based on scroll
        // Starts at z=30, pushes all the way to z=-50 throughout the scroll
        state.camera.position.x = Math.sin(t * 0.1) * 4 + scroll * 15;
        state.camera.position.y = Math.cos(t * 0.15) * 2 - scroll * 10;
        state.camera.position.z = THREE.MathUtils.lerp(30, -60, scroll); // Dramatic depth plunge

        // Look around dynamically
        const lookX = Math.sin(t * 0.2) * 5 + scroll * 10;
        const lookY = Math.cos(t * 0.2) * 5 - scroll * 5;
        state.camera.lookAt(new THREE.Vector3(lookX, lookY, -scroll * 40));
    });

    return (
        <group ref={groupRef}>
            <fog attach="fog" args={["#040B16", 10, 50]} />
            <Lights />

            {/* Main centerpiece ball */}
            <SoccerBall />

            {/* Background duplicate balls floating in the abyss */}
            <SoccerBall offset={[-20, 15, -30]} scale={0.5} spinSpeed={0.01} />
            <SoccerBall offset={[25, -10, -50]} scale={0.8} spinSpeed={-0.005} />
            <SoccerBall offset={[-10, -20, -70]} scale={1.2} spinSpeed={0.02} />

            <EnergyParticles count={4000} />
        </group>
    );
}

interface GlobalSceneProps {
    isReplaying?: boolean;
    onReplayFinished?: () => void;
    onLoadComplete?: () => void;
}

export default function GlobalScene({ isReplaying, onReplayFinished, onLoadComplete }: GlobalSceneProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.to(containerRef.current, {
            opacity: 1,
            duration: 4,
            ease: "power2.inOut",
        });
    }, []);

    return (
        <div ref={containerRef} className="fixed inset-0 w-full h-screen bg-[#040B16] opacity-0 z-0 pointer-events-none overflow-hidden">
            <Loader isReplaying={isReplaying} onReplayFinished={onReplayFinished} onLoadComplete={onLoadComplete} />

            <div className="cinematic-vignette" />

            <div className="absolute inset-0 z-20 mix-blend-screen">
                <Canvas
                    shadows
                    dpr={[1, 2]}
                    camera={{ position: [0, 0, 30], fov: 45 }}
                    gl={{ alpha: true, antialias: true, toneMappingExposure: 1.5 }}
                >
                    <Suspense fallback={null}>
                        <SceneContent />
                    </Suspense>
                </Canvas>
            </div>

            {/* Heavy grain to make it look like 35mm film */}
            <div className="noise-bg opacity-[0.04]" />
        </div>
    );
}
