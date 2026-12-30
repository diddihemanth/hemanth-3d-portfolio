import React, { Component, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../lib/useReducedMotion';

export type SculptureMode = 'reviewx' | 'backdoor' | 'mlp' | 'vr';

interface HeroScene3DProps {
  mode: SculptureMode;
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const KineticSculpture: React.FC<{ mode: SculptureMode; reduced: boolean }> = ({
  mode,
  reduced,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const dragRef = useRef({ active: false, x: 0, y: 0, rotX: 0, rotY: 0 });

  const accentHex = useMemo(() => {
    switch (mode) {
      case 'reviewx':
        return '#EF3E2C';
      case 'backdoor':
        return '#FF4632';
      case 'mlp':
        return '#F4F3EF';
      case 'vr':
        return '#EF3E2C';
    }
  }, [mode]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const speed = reduced ? 0.08 : 1;

    if (rootRef.current) {
      const targetX = state.pointer.y * 0.28 + dragRef.current.rotX;
      const targetY = state.pointer.x * 0.42 + dragRef.current.rotY;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        0.05
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY + t * 0.14 * speed,
        0.05
      );
    }

    if (ringARef.current) {
      ringARef.current.rotation.x += dt * 0.35 * speed;
      ringARef.current.rotation.z += dt * 0.18 * speed;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.y -= dt * 0.28 * speed;
      ringBRef.current.rotation.x += dt * 0.15 * speed;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.z -= dt * 0.24 * speed;
      ringCRef.current.rotation.y += dt * 0.12 * speed;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.4 * speed;
      coreRef.current.rotation.x += dt * 0.22 * speed;
    }
  });

  // Orbiting telemetry node positions
  const nodes = useMemo(() => {
    const count = 14;
    return Array.from({ length: count }, (_, i) => {
      const theta = (i / count) * Math.PI * 2;
      const phi = Math.sin(i * 1.9) * 0.85;
      const r = 2.65 + (i % 3) * 0.28;
      return {
        pos: [
          r * Math.cos(theta) * Math.cos(phi),
          r * Math.sin(phi),
          r * Math.sin(theta) * Math.cos(phi),
        ] as [number, number, number],
        isHot: i % 4 === 0,
      };
    });
  }, []);

  return (
    <Float speed={reduced ? 0.4 : 1.5} rotationIntensity={0.22} floatIntensity={0.45}>
      <group
        ref={rootRef}
        scale={1.08}
        onPointerDown={(e) => {
          dragRef.current.active = true;
          dragRef.current.x = e.clientX;
          dragRef.current.y = e.clientY;
        }}
        onPointerUp={() => {
          dragRef.current.active = false;
        }}
        onPointerMove={(e) => {
          if (!dragRef.current.active) return;
          dragRef.current.rotY += (e.clientX - dragRef.current.x) * 0.008;
          dragRef.current.rotX += (e.clientY - dragRef.current.y) * 0.008;
          dragRef.current.x = e.clientX;
          dragRef.current.y = e.clientY;
        }}
      >
        {/* Central Core Morph */}
        <mesh ref={coreRef} castShadow>
          {mode === 'reviewx' && <octahedronGeometry args={[1.05, 1]} />}
          {mode === 'backdoor' && <icosahedronGeometry args={[1.02, 0]} />}
          {mode === 'mlp' && <torusKnotGeometry args={[0.76, 0.24, 140, 20]} />}
          {mode === 'vr' && <sphereGeometry args={[0.92, 48, 48]} />}
          <MeshDistortMaterial
            color="#101010"
            metalness={0.94}
            roughness={0.14}
            distort={mode === 'vr' ? 0.24 : 0.08}
            speed={reduced ? 0.3 : 1.8}
            emissive={mode === 'backdoor' ? '#EF3E2C' : '#240806'}
            emissiveIntensity={mode === 'backdoor' ? 0.45 : 0.28}
          />
        </mesh>

        {/* Inner Vermilion Precision Core */}
        <mesh scale={0.42}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color={accentHex}
            emissive="#EF3E2C"
            emissiveIntensity={1.6}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>

        {/* Outer Brushed Titanium / Obsidian Gimbal Ring A */}
        <mesh ref={ringARef}>
          <torusGeometry args={[1.85, 0.055, 24, 128]} />
          <meshStandardMaterial
            color="#D6D5CE"
            metalness={0.92}
            roughness={0.22}
          />
        </mesh>

        {/* Vivid Vermilion Kinetic Ring B */}
        <mesh ref={ringBRef} rotation={[Math.PI / 3, 0.4, 0]}>
          <torusGeometry args={[2.18, 0.032, 20, 128]} />
          <meshStandardMaterial
            color="#EF3E2C"
            emissive="#EF3E2C"
            emissiveIntensity={0.95}
            metalness={0.65}
            roughness={0.24}
          />
        </mesh>

        {/* Outer Architectural Wireframe Ring C */}
        <mesh ref={ringCRef} rotation={[0.9, Math.PI / 4, 0]}>
          <torusGeometry args={[2.55, 0.018, 12, 96]} />
          <meshStandardMaterial
            color="#F4F3EF"
            metalness={0.85}
            roughness={0.3}
            opacity={0.7}
            transparent
          />
        </mesh>

        {/* Mode-specific secondary geometric cage */}
        <mesh rotation={[0.4, 0.8, 0.2]} scale={mode === 'backdoor' ? 1.95 : 1.72}>
          <icosahedronGeometry args={[1, mode === 'mlp' ? 2 : 1]} />
          <meshBasicMaterial
            color={mode === 'mlp' ? '#F4F3EF' : '#EF3E2C'}
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* Floating precision telemetry nodes */}
        {nodes.map((node, i) => (
          <mesh key={i} position={node.pos}>
            <boxGeometry args={node.isHot ? [0.1, 0.1, 0.1] : [0.055, 0.055, 0.055]} />
            <meshStandardMaterial
              color={node.isHot ? '#EF3E2C' : '#F4F3EF'}
              emissive={node.isHot ? '#EF3E2C' : '#000000'}
              emissiveIntensity={node.isHot ? 1.2 : 0}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        ))}

        {/* MLP stacked contour rings */}
        {mode === 'mlp' &&
          [-1.1, -0.55, 0.55, 1.1].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.65 - Math.abs(y) * 0.45, 0.016, 12, 80]} />
              <meshStandardMaterial color="#EF3E2C" emissive="#EF3E2C" emissiveIntensity={0.6} />
            </mesh>
          ))}

        {/* VR binocular optical lens frames */}
        {mode === 'vr' &&
          [-0.85, 0.85].map((x, idx) => (
            <mesh key={idx} position={[x, 0, 1.35]}>
              <torusGeometry args={[0.48, 0.03, 18, 64]} />
              <meshStandardMaterial
                color="#F4F3EF"
                metalness={0.9}
                roughness={0.15}
                emissive="#EF3E2C"
                emissiveIntensity={0.25}
              />
            </mesh>
          ))}
      </group>
    </Float>
  );
};

const FallbackSculpture: React.FC<{ mode: SculptureMode }> = ({ mode }) => (
  <div className="relative w-full h-full flex items-center justify-center bg-[#0A0A0A] overflow-hidden">
    <div className="absolute inset-0 cutting-mat opacity-70" />
    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-[#F4F3EF]/40 flex items-center justify-center animate-[spin_28s_linear_infinite]">
      <div className="w-48 h-48 md:w-64 md:h-64 rounded-full border-2 border-[#EF3E2C] rotate-45 flex items-center justify-center">
        <div className="w-28 h-28 md:w-36 md:h-36 border border-[#F4F3EF]/60 bg-gradient-to-br from-[#EF3E2C]/35 via-[#0F0F0F] to-[#050505]" />
      </div>
    </div>
    <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-widest text-[#9A9992]">
      MODE // {mode.toUpperCase()}
    </span>
  </div>
);

export const HeroScene3D: React.FC<HeroScene3DProps> = ({ mode }) => {
  const reduced = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <FallbackSculpture mode={mode} />;
  }

  return (
    <WebGLErrorBoundary fallback={<FallbackSculpture mode={mode} />}>
      <div className="relative w-full h-full cursor-grab active:cursor-grabbing select-none">
        {/* Dramatic studio radial backdrop inside viewport frame */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, rgba(239,62,44,0.34) 0%, rgba(20,20,20,0.92) 48%, rgba(5,5,5,1) 82%)',
          }}
        />
        <div className="absolute inset-0 cutting-mat opacity-35 pointer-events-none" />

        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[6, 6, 6]} intensity={2.4} color="#F4F3EF" />
          <directionalLight position={[-6, -4, 4]} intensity={2.2} color="#EF3E2C" />
          <pointLight position={[0, 0, 3]} intensity={1.8} color="#EF3E2C" distance={9} />
          <pointLight position={[0, 5, -3]} intensity={1.2} color="#F4F3EF" distance={10} />

          <KineticSculpture mode={mode} reduced={reduced} />

          <Sparkles
            count={reduced ? 12 : 36}
            scale={7.2}
            size={1.6}
            speed={reduced ? 0.1 : 0.35}
            color="#F4F3EF"
            opacity={0.42}
          />
          <Sparkles
            count={reduced ? 8 : 20}
            scale={5.4}
            size={2.1}
            speed={reduced ? 0.1 : 0.5}
            color="#EF3E2C"
            opacity={0.62}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
