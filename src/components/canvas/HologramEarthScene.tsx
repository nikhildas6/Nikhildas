'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import * as THREE from 'three';

function HolographicEarth() {
  const earthRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (earthRef.current) {
      earthRef.current.rotation.y += delta * 0.3;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.4;
      ringRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group>
      {/* Outer Wireframe Holographic Earth Sphere */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1.8, 32, 32]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00e5ff"
          emissiveIntensity={0.6}
          wireframe={true}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Orbiting Satellite Communication Ring */}
      <mesh ref={ringRef} scale={[1.4, 1.4, 1.4]}>
        <torusGeometry args={[1.6, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#7000ff"
          emissive="#7000ff"
          emissiveIntensity={0.9}
        />
      </mesh>

      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
      <pointLight position={[-10, -10, -10]} intensity={1.5} color="#7000ff" />
    </group>
  );
}

export const HologramEarthScene: React.FC = () => {
  return (
    <div className="w-full h-[400px]">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 50 }} gl={{ antialias: true, alpha: true }}>
        <HolographicEarth />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.9} />
      </Canvas>
    </div>
  );
};
