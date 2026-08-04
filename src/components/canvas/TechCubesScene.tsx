'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Text } from '@react-three/drei';
import * as THREE from 'three';

const techItems = [
  { name: 'Python', color: '#3776AB', pos: [-2.5, 1.2, 0] },
  { name: 'LangGraph', color: '#00f0ff', pos: [0, 1.5, 0.5] },
  { name: 'Qdrant', color: '#7000ff', pos: [2.5, 1.2, 0] },
  { name: 'FastAPI', color: '#009688', pos: [-2.8, -1.2, 0] },
  { name: 'Next.js', color: '#ffffff', pos: [0, -1.5, -0.5] },
  { name: 'ROS2', color: '#ff5722', pos: [2.8, -1.2, 0] },
];

function FloatingTechCube({ name, color, position }: { name: string; color: string; position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1} position={position}>
      <mesh ref={meshRef}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>
      <Text
        position={[0, 0, 0.7]}
        fontSize={0.25}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3Fwg03G244iI18Mn.woff"
      >
        {name}
      </Text>
    </Float>
  );
}

export const TechCubesScene: React.FC = () => {
  return (
    <div className="w-full h-[350px]">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#00f0ff" />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#7000ff" />

        {techItems.map((item) => (
          <FloatingTechCube
            key={item.name}
            name={item.name}
            color={item.color}
            position={item.pos as [number, number, number]}
          />
        ))}

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
      </Canvas>
    </div>
  );
};
