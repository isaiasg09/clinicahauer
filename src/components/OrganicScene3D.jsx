import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createBotanicalLeafShape() {
  const shape = new THREE.Shape();
  shape.moveTo(0, -0.34);
  shape.bezierCurveTo(0.22, -0.18, 0.25, 0.14, 0, 0.36);
  shape.bezierCurveTo(-0.25, 0.14, -0.22, -0.18, 0, -0.34);
  return shape;
}

function PawMedallion3D({ position, scale = 1, color = '#2F92A4', scrollRef, speed = 1, phase = 0 }) {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;

    groupRef.current.position.y =
      position[1] + Math.sin(t * 0.7 + phase) * 0.14 + (s - 0.5) * speed * 0.85;
    groupRef.current.rotation.y = t * 0.22 + s * Math.PI * 1.4 + phase;
    groupRef.current.rotation.z = Math.sin(t * 0.45 + phase) * 0.16;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Almofada central */}
      <mesh scale={[1.15, 0.92, 0.36]}>
        <sphereGeometry args={[0.16, 18, 18]} />
        <meshStandardMaterial color={color} roughness={0.42} metalness={0.08} transparent opacity={0.78} />
      </mesh>
      {/* 4 dedinhos */}
      {[
        [-0.17, 0.16, 0.02],
        [-0.06, 0.23, 0.02],
        [0.06, 0.23, 0.02],
        [0.17, 0.16, 0.02],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos} scale={[0.85, 1.05, 0.42]}>
          <sphereGeometry args={[0.055, 14, 14]} />
          <meshStandardMaterial color={color} roughness={0.42} metalness={0.08} transparent opacity={0.82} />
        </mesh>
      ))}
    </group>
  );
}

function PeripheralLeaf3D({ position, scale = 1, color = '#27993C', scrollRef, speed = 1, phase = 0 }) {
  const meshRef = useRef(null);
  const geometry = useMemo(() => new THREE.ShapeGeometry(createBotanicalLeafShape(), 14), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;

    meshRef.current.position.y =
      position[1] + Math.cos(t * 0.65 + phase) * 0.16 - (s - 0.5) * speed * 1.1;
    meshRef.current.rotation.z = Math.sin(t * 0.4 + phase) * 0.3 + s * 1.8;
    meshRef.current.rotation.x = Math.cos(t * 0.35 + phase) * 0.28 + 0.35;
    meshRef.current.rotation.y = Math.sin(t * 0.3 + phase) * 0.45 + s * 1.2;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={position} scale={scale}>
      <meshStandardMaterial
        color={color}
        side={THREE.DoubleSide}
        roughness={0.55}
        metalness={0.04}
        transparent
        opacity={0.48}
      />
    </mesh>
  );
}

function PeripheralRing3D({ position, radius, color, scrollRef, phase = 0 }) {
  const ringRef = useRef(null);

  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;

    ringRef.current.rotation.x = 0.6 + Math.sin(t * 0.25 + phase) * 0.25 + s * 1.1;
    ringRef.current.rotation.y = t * 0.15 + s * 1.6 + phase;
    ringRef.current.position.y = position[1] + Math.sin(t * 0.5 + phase) * 0.12;
  });

  return (
    <mesh ref={ringRef} position={position}>
      <torusGeometry args={[radius, 0.012, 14, 96]} />
      <meshBasicMaterial color={color} transparent opacity={0.28} />
    </mesh>
  );
}

function AmbientScrollRig() {
  const smoothScrollRef = useRef(0);
  const particlesRef = useRef(null);

  const particlePositions = useMemo(() => {
    const count = 44;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      positions[i * 3] = side * (3.2 + ((i * 19) % 10) * 0.1);
      positions[i * 3 + 1] = (((i * 29) % 24) - 12) * 0.32;
      positions[i * 3 + 2] = -0.8 - ((i * 13) % 7) * 0.2;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    smoothScrollRef.current = THREE.MathUtils.lerp(smoothScrollRef.current, targetProgress, 0.06);

    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.getElapsedTime() * 0.025 + smoothScrollRef.current * 0.6;
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#FFFDF8" />
      <directionalLight position={[4, 6, 5]} intensity={1.15} color="#FFF7EA" />

      {/* Margem Esquerda (exclusivamente x entre -3.95 e -3.35) */}
      <PeripheralLeaf3D
        position={[-3.68, 1.55, -0.5]}
        scale={1.05}
        color="#27993C"
        scrollRef={smoothScrollRef}
        speed={1.25}
        phase={0.4}
      />
      <PawMedallion3D
        position={[-3.48, -0.4, -0.3]}
        scale={0.85}
        color="#2F92A4"
        scrollRef={smoothScrollRef}
        speed={0.9}
        phase={1.2}
      />
      <PeripheralRing3D
        position={[-3.75, -1.75, -0.9]}
        radius={0.58}
        color="#27993C"
        scrollRef={smoothScrollRef}
        phase={0.8}
      />

      {/* Margem Direita (exclusivamente x entre +3.35 e +3.95) */}
      <PeripheralRing3D
        position={[3.68, 1.45, -0.8]}
        radius={0.68}
        color="#2F92A4"
        scrollRef={smoothScrollRef}
        phase={2.1}
      />
      <PawMedallion3D
        position={[3.52, 0.15, -0.25]}
        scale={0.92}
        color="#27993C"
        scrollRef={smoothScrollRef}
        speed={-1.05}
        phase={2.8}
      />
      <PeripheralLeaf3D
        position={[3.72, -1.35, -0.45]}
        scale={1.15}
        color="#1E7B30"
        scrollRef={smoothScrollRef}
        speed={-1.2}
        phase={1.9}
      />

      {/* Partículas orgânicas discretas nas margens */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#27993C"
          size={0.042}
          transparent
          opacity={0.34}
          sizeAttenuation
        />
      </points>
    </>
  );
}

export default function OrganicScene3D() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      className="h-full w-full pointer-events-none"
    >
      <AmbientScrollRig />
    </Canvas>
  );
}
