"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NetworkSphere() {
  const groupRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const reducedMotionRef = useRef(false);

  const { nodePositions, linePositions } = useMemo(() => {
    const count = 96;
    const radius = 2.65;
    const pts: THREE.Vector3[] = [];

    // Fibonacci sphere distribution for crisp geometric symmetry
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radius,
          y * radius,
          Math.sin(theta) * r * radius
        )
      );
    }

    const posArray = new Float32Array(count * 3);
    pts.forEach((p, i) => {
      posArray[i * 3] = p.x;
      posArray[i * 3 + 1] = p.y;
      posArray[i * 3 + 2] = p.z;
    });

    const segments: number[] = [];
    const maxDist = 1.02;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          segments.push(
            pts[i].x,
            pts[i].y,
            pts[i].z,
            pts[j].x,
            pts[j].y,
            pts[j].z
          );
        }
      }
    }

    return {
      nodePositions: posArray,
      linePositions: new Float32Array(segments),
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", onMotionChange);

    const onMove = (e: PointerEvent) => {
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      pointerRef.current.x = (e.clientX / w) * 2 - 1;
      pointerRef.current.y = -(e.clientY / h) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      mq.removeEventListener("change", onMotionChange);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  useFrame((_, delta) => {
    const g = groupRef.current;
    if (!g || reducedMotionRef.current) return;
    const dt = Math.min(delta, 0.05);
    g.rotation.y += dt * 0.085;
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      pointerRef.current.y * 0.22 + 0.14,
      dt * 2.2
    );
    g.rotation.z = THREE.MathUtils.lerp(
      g.rotation.z,
      -pointerRef.current.x * 0.12,
      dt * 2.2
    );
  });

  return (
    <group ref={groupRef} position={[1.3, 0.1, 0]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00F0FF"
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00F0FF"
          size={0.048}
          sizeAttenuation
          transparent
          opacity={0.55}
          depthWrite={false}
        />
      </points>

      {/* Subtle inner icosahedron wireframe */}
      <mesh>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial
          color="#7C3AED"
          wireframe
          transparent
          opacity={0.08}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export function AmbientCanvas() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-75"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.4], fov: 44 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
        }}
      >
        <NetworkSphere />
      </Canvas>
    </div>
  );
}
