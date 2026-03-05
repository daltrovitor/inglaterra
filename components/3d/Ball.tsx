"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useGLTF, Float, ContactShadows } from "@react-three/drei";
import gsap from "gsap";

export function SoccerBall({
    offset = [0, 0, 0],
    scale = 1,
    spinSpeed = 0.005
}: {
    offset?: [number, number, number],
    scale?: number,
    spinSpeed?: number
}) {
    const groupRef = useRef<THREE.Group>(null!);
    const { scene } = useGLTF("/bola.glb");

    // Clone the scene so multiple balls can have different materials/transforms without interfering if imported multiple times
    const clonedScene = scene.clone(true);

    const isMain = offset[0] === 0 && offset[1] === 0 && offset[2] === 0;

    useEffect(() => {
        // Setup initial properties based on if it's the main ball or a background clone

        if (isMain) {
            // Main ball dramatic entry
            groupRef.current.scale.set(80, 80, 80);
            groupRef.current.position.set(30, -20, 40);

            const tl = gsap.timeline({ delay: 6.0 });

            tl.to(groupRef.current.position, {
                x: 0,
                y: 0,
                z: 0,
                duration: 5,
                ease: "power3.inOut",
            });

            tl.to(groupRef.current.scale, {
                x: 35,
                y: 35,
                z: 35,
                duration: 5,
                ease: "power2.out",
            }, 0);

            tl.from(groupRef.current.rotation, {
                x: Math.PI * 6,
                y: -Math.PI * 6,
                duration: 8,
                ease: "expo.out",
            }, 0);
        } else {
            // Background balls
            groupRef.current.scale.setScalar(35 * scale);
            groupRef.current.position.set(offset[0], offset[1], offset[2]);

            gsap.from(groupRef.current.position, {
                y: offset[1] - 50,
                duration: 10 + Math.random() * 5,
                ease: "power1.out",
                delay: 6 + Math.random() * 2
            });
        }
    }, [offset, scale]);

    useFrame((state) => {
        const scroll = typeof window !== 'undefined' ? window.scrollY / (document.body.scrollHeight - window.innerHeight) : 0;
        const isMain = offset[0] === 0 && offset[1] === 0 && offset[2] === 0;

        if (groupRef.current) {
            // Continuous spin
            groupRef.current.rotation.y += spinSpeed;
            groupRef.current.rotation.x += spinSpeed * 0.5;

            // Scroll parallax
            if (isMain) {
                // Main ball shoots past the camera
                groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, scroll * 20, 0.05);
                groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, scroll * 150 - 20, 0.05);
                groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, scroll * Math.PI * 4, 0.05);
            } else {
                groupRef.current.position.y = offset[1] + Math.sin(state.clock.elapsedTime + offset[0]) * 2 + scroll * 10 * scale;
            }
        }
    });

    return (
        <group ref={groupRef}>
            <Float speed={isMain ? 1 : 0.5} rotationIntensity={isMain ? 0.5 : 2} floatIntensity={1}>
                {/* Apply a subtle crimson-gold tint override to the ball for the England theme */}
                <mesh>
                    <primitive
                        object={clonedScene}
                        scale={1}
                        rotation={[0, 0, 0]}
                    />
                </mesh>
            </Float>

            {offset[0] === 0 && (
                <ContactShadows
                    position={[0, -5, 0]}
                    opacity={0.8}
                    scale={50}
                    blur={3}
                    far={20}
                    color="#CF081F"
                />
            )}
        </group>
    );
}

useGLTF.preload("/bola.glb");
