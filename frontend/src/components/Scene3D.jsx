import React, { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, Environment, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

/**
 * Cinematic hero 3D scene.
 * - Volumetric fog + light beams
 * - Reflective "disco" sphere
 * - Floating 3D "THIS MOMENT" (extruded planes)
 * - Particles
 * - Cursor parallax on camera + scroll depth
 */

function LightBeam({ position, rotation, color = "#D4AF37", intensity = 4 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z =
        rotation[2] + Math.sin(state.clock.elapsedTime * 0.6) * 0.08;
      ref.current.material.opacity =
        0.28 + Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
    }
  });
  return (
    <mesh ref={ref} position={position} rotation={rotation}>
      <coneGeometry args={[1.8, 12, 32, 1, true]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.32}
        side={THREE.DoubleSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function DiscoSphere({ position }) {
  const ref = useRef();
  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.35;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.6}>
      <mesh ref={ref} position={position} castShadow>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color="#f5f5f5"
          metalness={1}
          roughness={0.08}
          envMapIntensity={1.4}
        />
      </mesh>
    </Float>
  );
}

function OrbSphere({ position, color = "#D4AF37" }) {
  return (
    <Float speed={0.7} rotationIntensity={0.3} floatIntensity={1.2}>
      <mesh position={position}>
        <sphereGeometry args={[0.55, 48, 48]} />
        <MeshDistortMaterial
          color={color}
          distort={0.35}
          speed={1.4}
          metalness={0.7}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
}

function Silhouettes() {
  // Stylized performer silhouettes far in background
  const items = useMemo(
    () => [
      { x: -4.2, y: -1.6, s: 1.2 },
      { x: -2.4, y: -1.8, s: 1.0 },
      { x: 2.0, y: -1.8, s: 1.0 },
      { x: 4.0, y: -1.6, s: 1.1 },
    ],
    []
  );
  return (
    <group position={[0, 0, -6]}>
      {items.map((it, i) => (
        <mesh key={i} position={[it.x, it.y, 0]}>
          <capsuleGeometry args={[0.32 * it.s, 1.1 * it.s, 6, 12]} />
          <meshBasicMaterial color="#000" transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingLogo() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.12;
    }
  });
  return (
    <group ref={group} position={[0, 0.2, -0.5]}>
      {/* Rings that suggest a stage */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.3, 0]}>
        <ringGeometry args={[2.2, 2.35, 128]} />
        <meshBasicMaterial
          color="#D4AF37"
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.32, 0]}>
        <ringGeometry args={[2.7, 2.78, 128]} />
        <meshBasicMaterial
          color="#D4AF37"
          transparent
          opacity={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function CameraRig({ pointer }) {
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const targetX = pointer.current.x * 0.6 + Math.sin(t * 0.15) * 0.15;
    const targetY = pointer.current.y * 0.4 + Math.cos(t * 0.2) * 0.1;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.04;
    state.camera.position.y += (0.2 + targetY - state.camera.position.y) * 0.04;
    state.camera.lookAt(0, 0, -2);
  });
  return null;
}

export default function Scene3D({ pointerRef, quality = "high" }) {
  const isLow = quality === "low";
  return (
    <Canvas
      dpr={isLow ? [1, 1] : [1, 1.75]}
      camera={{ position: [0, 0.2, 5.5], fov: 55 }}
      gl={{ antialias: !isLow, powerPreference: "high-performance", alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#050505"]} />
      <fog attach="fog" args={["#050505", 6, 18]} />

      <ambientLight intensity={0.25} />
      <spotLight
        position={[0, 6, 3]}
        angle={0.6}
        penumbra={1}
        intensity={1.8}
        color="#fff8e0"
        castShadow={!isLow}
      />
      <pointLight position={[-3, 2, 2]} intensity={0.9} color="#D4AF37" />
      <pointLight position={[3, -2, 2]} intensity={0.6} color="#8be9fd" />

      <Suspense fallback={null}>
        <FloatingLogo />
        <DiscoSphere position={[0, 1.4, -1.2]} />
        <OrbSphere position={[-2.6, 0.4, -1]} color="#D4AF37" />
        <OrbSphere position={[2.8, -0.3, -1.3]} color="#a084ff" />

        <LightBeam position={[-2.4, 3, -2]} rotation={[0.2, 0, 0.3]} color="#D4AF37" />
        <LightBeam position={[2.4, 3, -2]} rotation={[0.2, 0, -0.3]} color="#fff2c2" />
        <LightBeam position={[0, 3.4, -3]} rotation={[0.1, 0, 0]} color="#ffffff" />

        <Silhouettes />

        {!isLow && (
          <Sparkles
            count={80}
            scale={[10, 6, 6]}
            size={2}
            speed={0.3}
            color="#D4AF37"
            opacity={0.9}
          />
        )}
        <Sparkles count={40} scale={[12, 8, 8]} size={1} speed={0.2} color="#ffffff" opacity={0.5} />

        <Environment preset="night" />
      </Suspense>

      <CameraRig pointer={pointerRef} />
    </Canvas>
  );
}
