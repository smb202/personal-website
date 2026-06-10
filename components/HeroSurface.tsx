"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * An animated econometric surface: a wireframe terrain whose height field
 * behaves like a volatility surface, colored by height from indigo (low)
 * to cyan (high) — the site's existing accent gradient.
 */
function Surface({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);

  const SEG = 72;
  const SIZE = 13;

  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    g.rotateX(-Math.PI / 2);
    const colors = new Float32Array(g.attributes.position.count * 3);
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return g;
  }, []);

  const lowColor = useMemo(() => new THREE.Color("#6366f1"), []); // indigo-500
  const highColor = useMemo(() => new THREE.Color("#22d3ee"), []); // cyan-400
  const tmp = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.35;
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    const col = geometry.attributes.color as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      // layered waves: long macro cycle + shorter shocks, like a vol surface
      const y =
        Math.sin(x * 0.55 + t) * Math.cos(z * 0.45 - t * 0.8) * 0.65 +
        Math.sin(x * 1.4 - t * 1.6) * 0.18 +
        Math.cos(z * 1.1 + t * 1.2) * 0.18 +
        Math.sin((x + z) * 0.3 + t * 0.5) * 0.35;
      pos.setY(i, y);

      const h = THREE.MathUtils.clamp((y + 1.1) / 2.2, 0, 1);
      tmp.copy(lowColor).lerp(highColor, h);
      col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    geometry.computeVertexNormals();

    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0012;
      // gentle parallax toward the cursor
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouse.current.y * 0.06,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        mouse.current.x * 0.04,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.6, 0]}>
      <mesh ref={meshRef} geometry={geometry}>
        <meshBasicMaterial
          vertexColors
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>
      <points ref={pointsRef} geometry={geometry}>
        <pointsMaterial
          vertexColors
          size={0.045}
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function HeroSurface() {
  const mouse = useRef({ x: 0, y: 0 });

  return (
    <div
      className="absolute inset-0 -z-10"
      aria-hidden="true"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mouse.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        mouse.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
      }}
    >
      <Canvas
        camera={{ position: [0, 3.4, 8.2], fov: 48 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.75]}
      >
        <Surface mouse={mouse} />
      </Canvas>
      {/* fade the surface into the page so text stays readable */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0a0e17]/55 via-transparent to-[#0a0e17]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0e17]/85 via-[#0a0e17]/30 to-transparent" />
    </div>
  );
}
