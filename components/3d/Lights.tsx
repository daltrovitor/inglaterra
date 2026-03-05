"use client";

export function Lights() {
    return (
        <>
            {/* Subtle ambient — deep navy mood */}
            <ambientLight intensity={0.15} color="#1B2838" />

            {/* Key light — cold stadium floodlight from above */}
            <spotLight
                position={[15, 35, 20]}
                angle={0.12}
                penumbra={0.9}
                intensity={12}
                castShadow
                color="#E8EAED"
                shadow-bias={-0.0001}
            />

            {/* Red dramatic accent from the side */}
            <spotLight
                position={[25, 5, -15]}
                angle={0.35}
                penumbra={1}
                intensity={20}
                color="#CF081F"
            />

            {/* Warm gold fill from below */}
            <pointLight position={[0, -12, 5]} intensity={3} color="#C9A94E" />

            {/* Cool blue backlight — evoking English winter skies */}
            <directionalLight position={[-20, 10, 10]} intensity={1.5} color="#3A6B8C" />

            {/* Top highlight — subtle gold for regal feel */}
            <pointLight position={[0, 25, -10]} intensity={1.5} color="#C9A94E" />

            {/* Rim light — white for contrast */}
            <spotLight
                position={[-15, 15, 25]}
                angle={0.3}
                penumbra={0.8}
                intensity={6}
                color="#FFFFFF"
            />
        </>
    );
}
