"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Center } from "@react-three/drei";
import * as THREE from "three";

function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);

  // Slow automatic rotation to make it look active
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  // Generate double helix base pair positions
  const pairsCount = 14;
  const radius = 1.2;
  const heightStep = 0.35;

  const spheres = [];
  const connectors = [];

  for (let i = 0; i < pairsCount; i++) {
    const y = (i - pairsCount / 2) * heightStep;
    const angle = i * 0.45;

    const x1 = Math.cos(angle) * radius;
    const z1 = Math.sin(angle) * radius;
    const x2 = Math.cos(angle + Math.PI) * radius;
    const z2 = Math.sin(angle + Math.PI) * radius;

    // Base pair spheres (Adenine/Thymine & Cytosine/Guanine representation)
    spheres.push(
      <mesh key={`s1-${i}`} position={[x1, y, z1]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.6} />
      </mesh>
    );
    spheres.push(
      <mesh key={`s2-${i}`} position={[x2, y, z2]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.6} />
      </mesh>
    );

    // Connecting bond line between base pairs
    const points = [new THREE.Vector3(x1, y, z1), new THREE.Vector3(x2, y, z2)];
    const lineGeometry = new THREE.BufferGeometry().setFromPoints(points);
    connectors.push(
      <lineSegments key={`l-${i}`} geometry={lineGeometry}>
        <lineBasicMaterial color="#334155" linewidth={2} />
      </lineSegments>
    );
  }

  return (
    <group ref={groupRef}>
      {spheres}
      {connectors}
    </group>
  );
}

export function DnaHelixViewer() {
  return (
    <div className="w-full h-[320px] bg-slate-900/80 border border-emerald-500/30 rounded-2xl overflow-hidden relative backdrop-blur-md shadow-[0_0_25px_rgba(16,185,129,0.15)]">
      {/* Top Overlay Header */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
          Interactive 3D Helix
        </span>
        <span className="text-[10px] font-mono text-slate-400">
          [DRAG TO ROTATE / ZOOM]
        </span>
      </div>

      {/* Three.js Canvas */}
      <Canvas camera={{ position: [0, 0, 5.5], fov: 50 }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={2} />
        <Center>
          <DNAHelix />
        </Center>
        <OrbitControls 
          enableZoom={true} 
          enablePan={false} 
          minDistance={3} 
          maxDistance={8}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}