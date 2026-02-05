'use client';

import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
    Float,
    ContactShadows,
    PresentationControls,
    Environment,
    MeshDistortMaterial,
    Torus,
    Icosahedron
} from '@react-three/drei';
import * as THREE from 'three';

function PhantomCore() {
    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.008;
            groupRef.current.rotation.x += 0.002;
        }
    });

    return (
        <group ref={groupRef}>
            {/* 1. The Main Processor Core (Obsidian/Glass Style) */}
            <mesh>
                <icosahedronGeometry args={[1.5, 4]} />
                <meshPhysicalMaterial
                    color="#1a1a1a"
                    roughness={0.1}
                    metalness={1}
                    transmission={0.3}
                    thickness={1.5}
                    ior={1.5}
                    clearcoat={1}
                    clearcoatRoughness={0}
                    emissive="#ffffff"
                    emissiveIntensity={0.05}
                />
            </mesh>

            {/* 2. Inner "Energy" Sphere (Silver Pulse) */}
            <Float speed={5} rotationIntensity={1} floatIntensity={0.5}>
                <mesh>
                    <sphereGeometry args={[0.6, 32, 32]} />
                    <meshStandardMaterial
                        color="#ffffff"
                        emissive="#ffffff"
                        emissiveIntensity={2}
                        toneMapped={false}
                    />
                </mesh>
            </Float>

            {/* 3. Orbital Chrome Rings */}
            <group rotation={[Math.PI / 4, 0, 0]}>
                <Torus args={[2.4, 0.04, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
                    <meshStandardMaterial color="#ffffff" metalness={1} roughness={0} />
                </Torus>
            </group>
            <group rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
                <Torus args={[2.7, 0.03, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
                    <meshStandardMaterial color="#666666" metalness={1} roughness={0} />
                </Torus>
            </group>

            {/* 4. Floating Nodes (Tech Gray) */}
            {[
                [2, 1.5, 0], [-2, -1.5, 1], [0, 2.8, -1.5]
            ].map((pos, i) => (
                <Float key={i} speed={3} rotationIntensity={1}>
                    <mesh position={pos as [number, number, number]}>
                        <boxGeometry args={[0.2, 0.2, 0.2]} />
                        <meshStandardMaterial color="#333333" metalness={1} roughness={0.1} />
                    </mesh>
                </Float>
            ))}

            {/* 5. Ghostly Distortion Volume */}
            <mesh>
                <sphereGeometry args={[1.6, 64, 64]} />
                <MeshDistortMaterial
                    color="#333333"
                    speed={2}
                    distort={0.2}
                    radius={1}
                    opacity={0.1}
                    transparent
                />
            </mesh>
        </group>
    );
}

export default function Scene3D() {
    return (
        <div className="w-full h-full flex items-center justify-center pointer-events-auto bg-transparent relative overflow-hidden">
            <Canvas
                shadows
                camera={{ position: [0, 0, 8], fov: 45 }}
                className="w-full h-full"
            >
                <Suspense fallback={null}>
                    <Environment preset="city" />

                    <ambientLight intensity={0.1} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#ffffff" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />

                    <PresentationControls
                        global
                        snap
                        speed={1.5}
                        rotation={[0, 0, 0]}
                        polar={[-0.2, 0.2]}
                        azimuth={[-0.4, 0.4]}
                    >
                        <group scale={1.1}>
                            <PhantomCore />
                        </group>
                    </PresentationControls>

                    <ContactShadows
                        position={[0, -3.5, 0]}
                        opacity={0.4}
                        scale={12}
                        blur={2.5}
                        far={10}
                        color="#000000"
                    />
                </Suspense>
            </Canvas>
        </div>
    );
}
