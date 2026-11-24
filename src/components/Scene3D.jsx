import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sphere } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function AmbientOrbs() {
  const group = useRef();
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = clock.getElapsedTime() * 0.05;
  });

  const orbs = useMemo(
    () => [
      { pos: [-4.2, 1.4, -2], scale: 0.85, color: "#d9dee7", emissive: "#9ca3af" },
      { pos: [4.6, 0.6, -1.5], scale: 0.55, color: "#f01e35", emissive: "#ff5368" },
      { pos: [-2.2, -1.2, -3], scale: 0.35, color: "#d9dee7", emissive: "#ffffff" },
      { pos: [2.8, 1.8, -4], scale: 0.28, color: "#ff5368", emissive: "#f01e35" },
    ],
    []
  );

  return (
    <group ref={group}>
      {orbs.map((o, i) => (
        <Float key={i} speed={1.2 + i * 0.2} rotationIntensity={0.2} floatIntensity={0.6}>
          <Sphere args={[1, 32, 32]} position={o.pos} scale={o.scale}>
            <meshStandardMaterial
              color={o.color}
              emissive={o.emissive}
              emissiveIntensity={0.35}
              metalness={0.85}
              roughness={0.25}
            />
          </Sphere>
        </Float>
      ))}
    </group>
  );
}

function Shards() {
  const geo = useMemo(() => new THREE.OctahedronGeometry(0.22), []);
  const mats = useMemo(
    () => [
      new THREE.MeshStandardMaterial({ color: "#d9dee7", metalness: 0.9, roughness: 0.2 }),
      new THREE.MeshStandardMaterial({ color: "#f01e35", metalness: 0.7, roughness: 0.3, emissive: "#f01e35", emissiveIntensity: 0.25 }),
    ],
    []
  );
  const items = useMemo(
    () => [
      { pos: [-3.4, 2.1, -1], mat: 0 },
      { pos: [3.5, -0.8, -2], mat: 1 },
      { pos: [1.2, 2.4, -3], mat: 0 },
      { pos: [-1.6, -1.8, -2.5], mat: 1 },
    ],
    []
  );

  return (
    <>
      {items.map((it, i) => (
        <Float key={i} speed={1.5} floatIntensity={0.8} rotationIntensity={0.8}>
          <mesh geometry={geo} material={mats[it.mat]} position={it.pos} />
        </Float>
      ))}
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="hero-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 7.5], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[0, 1, 2]} intensity={1.2} color="#f01e35" />
        <pointLight position={[-3, 2, 1]} intensity={0.6} color="#d9dee7" />
        <AmbientOrbs />
        <Shards />
      </Canvas>
    </div>
  );
}
