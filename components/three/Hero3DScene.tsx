"use client";

import { ContactShadows, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

import type { DampedPointerState } from "@/hooks/usePointerDamped";
import { damp } from "@/lib/motion";

export type HeroLayerId = "client" | "api" | "services" | "database";

interface Hero3DSceneProps {
  pointerRef: MutableRefObject<DampedPointerState>;
  scrollProgressRef: MutableRefObject<number>;
  activeLayer: HeroLayerId;
  onSelectLayer: (layer: HeroLayerId) => void;
  isDark: boolean;
  isVisible: boolean;
  dpr: [number, number];
  isCompactDevice: boolean;
}

interface SculptureRigProps {
  pointerRef: MutableRefObject<DampedPointerState>;
  scrollProgressRef: MutableRefObject<number>;
  activeLayer: HeroLayerId;
  onSelectLayer: (layer: HeroLayerId) => void;
  isDark: boolean;
  isCompactDevice: boolean;
}

function ModularSystemSculpture({
  pointerRef,
  scrollProgressRef,
  activeLayer,
  onSelectLayer,
  isDark,
  isCompactDevice,
}: SculptureRigProps) {
  const rootRef = useRef<THREE.Group>(null);
  const clientRef = useRef<THREE.Group>(null);
  const apiRef = useRef<THREE.Group>(null);
  const servicesRef = useRef<THREE.Group>(null);
  const svcLeftRef = useRef<THREE.Mesh>(null);
  const svcCenterRef = useRef<THREE.Mesh>(null);
  const svcRightRef = useRef<THREE.Mesh>(null);
  const dbRef = useRef<THREE.Group>(null);
  const pulseARef = useRef<THREE.Mesh>(null);
  const pulseBRef = useRef<THREE.Mesh>(null);
  const pulseCRef = useRef<THREE.Mesh>(null);

  const palette = useMemo(
    () =>
      isDark
        ? {
            slabPrimary: "#263248",
            slabSecondary: "#1B2436",
            slabEdge: "#56688A",
            cobalt: "#93ADFF",
            amber: "#FFB454",
            emerald: "#4ADE9A",
            rose: "#F48FB8",
            conduit: "#6D80A8",
          }
        : {
            slabPrimary: "#FFFFFF",
            slabSecondary: "#EEF0F6",
            slabEdge: "#BAC2D4",
            cobalt: "#294BE0",
            amber: "#F28C28",
            emerald: "#179E62",
            rose: "#E05C90",
            conduit: "#8A99BA",
          },
    [isDark]
  );

  const smoothedScroll = useRef(0);
  const smoothedRotX = useRef(0.38);
  const smoothedRotY = useRef(-0.52);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const pointer = pointerRef.current;
    const targetScroll = scrollProgressRef.current;

    smoothedScroll.current = damp(smoothedScroll.current, targetScroll, 6, delta);
    const explode = smoothedScroll.current; // 0 (assembled) -> 1 (exploded on scroll)

    // Restrained cursor-responsive rotation + gentle idle drift
    const targetY = -0.52 + (isCompactDevice ? 0 : pointer.x * 0.42) + explode * 0.85 + Math.sin(t * 0.45) * 0.08;
    const targetX = 0.36 + (isCompactDevice ? 0 : pointer.y * 0.22) - explode * 0.12 + Math.cos(t * 0.35) * 0.03;

    smoothedRotY.current = damp(smoothedRotY.current, targetY, 5.5, delta);
    smoothedRotX.current = damp(smoothedRotX.current, targetX, 5.5, delta);

    if (rootRef.current) {
      rootRef.current.rotation.y = smoothedRotY.current;
      rootRef.current.rotation.x = smoothedRotX.current;
      rootRef.current.position.y = Math.sin(t * 0.85) * 0.055 - explode * 0.22;
    }

    // Layered Z/Y exploded separation driven by scroll + subtle highlight lift on selected layer
    const lift = (id: HeroLayerId) => (activeLayer === id ? 0.14 : 0);

    if (clientRef.current) {
      const targetYPos = 1.02 + explode * 0.72 + lift("client");
      clientRef.current.position.y = damp(clientRef.current.position.y, targetYPos, 7, delta);
    }

    if (apiRef.current) {
      const targetYPos = 0.34 + explode * 0.22 + lift("api");
      apiRef.current.position.y = damp(apiRef.current.position.y, targetYPos, 7, delta);
      apiRef.current.rotation.y = Math.sin(t * 0.6) * 0.04;
    }

    if (servicesRef.current) {
      const targetYPos = -0.34 - explode * 0.24 + lift("services");
      servicesRef.current.position.y = damp(servicesRef.current.position.y, targetYPos, 7, delta);
    }

    // Explode the 3 service blocks radially when scrolling out of Hero
    if (svcLeftRef.current && svcCenterRef.current && svcRightRef.current) {
      const spread = explode * 0.42;
      svcLeftRef.current.position.x = damp(svcLeftRef.current.position.x, -0.78 - spread, 7, delta);
      svcRightRef.current.position.x = damp(svcRightRef.current.position.x, 0.78 + spread, 7, delta);
      svcCenterRef.current.position.z = damp(svcCenterRef.current.position.z, 0.18 + spread * 0.8, 7, delta);
    }

    if (dbRef.current) {
      const targetYPos = -1.04 - explode * 0.68 + lift("database");
      dbRef.current.position.y = damp(dbRef.current.position.y, targetYPos, 7, delta);
    }

    // Smooth vertical request pulses traveling across layers
    const span = 2.0 + explode * 1.1;
    const pA = ((t * 0.52) % 1) * span - span / 2;
    const pB = (((t * 0.52) + 0.34) % 1) * span - span / 2;
    const pC = (((t * 0.52) + 0.68) % 1) * span - span / 2;

    if (pulseARef.current) pulseARef.current.position.y = -pA;
    if (pulseBRef.current) pulseBRef.current.position.y = pB;
    if (pulseCRef.current) pulseCRef.current.position.y = -pC;
  });

  // Dispose geometries & materials cleanly on unmount
  useEffect(() => {
    const group = rootRef.current;
    return () => {
      if (!group) return;
      group.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
    };
  }, []);

  return (
    <group ref={rootRef} scale={isCompactDevice ? 0.84 : 0.94}>
      {/* Vertical Data Bus Conduits */}
      {(
        [
          [-0.78, 0, -0.35],
          [0, 0, 0.12],
          [0.78, 0, -0.35],
        ] as const
      ).map(([x, y, z], idx) => (
        <mesh key={idx} position={[x, y, z]}>
          <cylinderGeometry args={[0.014, 0.014, 2.25, 10]} />
          <meshStandardMaterial
            color={palette.conduit}
            transparent
            opacity={0.45}
            roughness={0.4}
            metalness={0.4}
          />
        </mesh>
      ))}

      {/* Traveling Request Signal Orbs */}
      <mesh ref={pulseARef} position={[0, 0, 0.12]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial
          color={palette.cobalt}
          emissive={palette.cobalt}
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </mesh>
      <mesh ref={pulseBRef} position={[-0.78, 0, -0.35]}>
        <sphereGeometry args={[0.048, 16, 16]} />
        <meshStandardMaterial
          color={palette.amber}
          emissive={palette.amber}
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </mesh>
      <mesh ref={pulseCRef} position={[0.78, 0, -0.35]}>
        <sphereGeometry args={[0.048, 16, 16]} />
        <meshStandardMaterial
          color={palette.emerald}
          emissive={palette.emerald}
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* LAYER 1: Client Edge Plate */}
      <group
        ref={clientRef}
        position={[0, 1.02, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectLayer("client");
        }}
      >
        <RoundedBox args={[2.35, 0.14, 1.55]} radius={0.05} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial
            color={palette.slabPrimary}
            roughness={0.38}
            metalness={0.08}
          />
        </RoundedBox>
        {/* Cobalt UI Window Accent Strip */}
        <RoundedBox args={[1.65, 0.06, 0.22]} radius={0.025} position={[-0.18, 0.09, -0.36]}>
          <meshStandardMaterial
            color={palette.cobalt}
            emissive={palette.cobalt}
            emissiveIntensity={activeLayer === "client" ? 0.45 : 0.18}
            roughness={0.25}
          />
        </RoundedBox>
        {/* Warm Editorial Accent Tiles */}
        <RoundedBox args={[0.58, 0.055, 0.56]} radius={0.025} position={[-0.68, 0.09, 0.18]}>
          <meshStandardMaterial color={palette.amber} roughness={0.35} metalness={0.1} />
        </RoundedBox>
        <RoundedBox args={[0.98, 0.055, 0.56]} radius={0.025} position={[0.24, 0.09, 0.18]}>
          <meshStandardMaterial color={palette.slabSecondary} roughness={0.45} metalness={0.05} />
        </RoundedBox>
        <mesh position={[0.88, 0.1, -0.36]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color={palette.emerald} emissive={palette.emerald} emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* LAYER 2: API Gateway & Rate-Limit Frame */}
      <group
        ref={apiRef}
        position={[0, 0.34, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectLayer("api");
        }}
      >
        <RoundedBox args={[2.55, 0.12, 1.7]} radius={0.05} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial
            color={palette.slabSecondary}
            roughness={0.32}
            metalness={0.22}
          />
        </RoundedBox>
        {/* Precision Gateway Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.09, 0]}>
          <torusGeometry args={[0.48, 0.045, 16, 48]} />
          <meshStandardMaterial
            color={palette.cobalt}
            emissive={palette.cobalt}
            emissiveIntensity={activeLayer === "api" ? 0.55 : 0.22}
            roughness={0.22}
            metalness={0.45}
          />
        </mesh>
        {/* Corner Auth / Guard Pins */}
        {(
          [
            [-1.02, 0.09, -0.58],
            [1.02, 0.09, -0.58],
            [-1.02, 0.09, 0.58],
            [1.02, 0.09, 0.58],
          ] as const
        ).map(([x, y, z], i) => (
          <mesh key={i} position={[x, y, z]}>
            <cylinderGeometry args={[0.055, 0.055, 0.09, 14]} />
            <meshStandardMaterial color={palette.slabEdge} roughness={0.3} metalness={0.5} />
          </mesh>
        ))}
      </group>

      {/* LAYER 3: Modular Compute Services Cluster */}
      <group
        ref={servicesRef}
        position={[0, -0.34, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectLayer("services");
        }}
      >
        <RoundedBox
          ref={svcLeftRef}
          args={[0.66, 0.38, 0.92]}
          radius={0.06}
          smoothness={4}
          position={[-0.78, 0, -0.18]}
          castShadow
        >
          <meshStandardMaterial
            color={palette.amber}
            emissive={palette.amber}
            emissiveIntensity={activeLayer === "services" ? 0.32 : 0.08}
            roughness={0.28}
            metalness={0.14}
          />
        </RoundedBox>

        <RoundedBox
          ref={svcCenterRef}
          args={[0.74, 0.44, 0.98]}
          radius={0.06}
          smoothness={4}
          position={[0, 0.03, 0.18]}
          castShadow
        >
          <meshStandardMaterial
            color={palette.cobalt}
            emissive={palette.cobalt}
            emissiveIntensity={activeLayer === "services" ? 0.38 : 0.14}
            roughness={0.24}
            metalness={0.22}
          />
        </RoundedBox>

        <RoundedBox
          ref={svcRightRef}
          args={[0.66, 0.38, 0.92]}
          radius={0.06}
          smoothness={4}
          position={[0.78, 0, -0.18]}
          castShadow
        >
          <meshStandardMaterial
            color={palette.emerald}
            emissive={palette.emerald}
            emissiveIntensity={activeLayer === "services" ? 0.32 : 0.08}
            roughness={0.28}
            metalness={0.14}
          />
        </RoundedBox>
      </group>

      {/* LAYER 4: Data & Cache Core */}
      <group
        ref={dbRef}
        position={[0, -1.04, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectLayer("database");
        }}
      >
        <RoundedBox args={[2.68, 0.16, 1.82]} radius={0.06} smoothness={4} receiveShadow castShadow>
          <meshStandardMaterial
            color={isDark ? "#121720" : "#181D24"}
            roughness={0.42}
            metalness={0.35}
          />
        </RoundedBox>
        {/* PostgreSQL Relational Stack */}
        <group position={[-0.68, 0.22, 0.04]}>
          {[0, 0.12, 0.24].map((yOff, i) => (
            <mesh key={i} position={[0, yOff, 0]}>
              <cylinderGeometry args={[0.34, 0.34, 0.08, 28]} />
              <meshStandardMaterial
                color={i === 2 ? palette.emerald : "#2B3544"}
                emissive={i === 2 ? palette.emerald : "#000000"}
                emissiveIntensity={activeLayer === "database" && i === 2 ? 0.45 : 0.12}
                roughness={0.28}
                metalness={0.35}
              />
            </mesh>
          ))}
        </group>
        {/* Redis In-Memory Prism */}
        <RoundedBox args={[0.62, 0.26, 0.62]} radius={0.05} position={[0.18, 0.22, 0.12]}>
          <meshStandardMaterial
            color={palette.rose}
            emissive={palette.rose}
            emissiveIntensity={activeLayer === "database" ? 0.4 : 0.12}
            roughness={0.26}
            metalness={0.2}
          />
        </RoundedBox>
        {/* Async Queue Partition Blocks */}
        <group position={[0.92, 0.18, -0.1]}>
          {[-0.22, 0, 0.22].map((zOff, i) => (
            <RoundedBox key={i} args={[0.38, 0.18, 0.14]} radius={0.03} position={[0, 0, zOff]}>
              <meshStandardMaterial color={palette.cobalt} roughness={0.3} metalness={0.25} />
            </RoundedBox>
          ))}
        </group>
      </group>
    </group>
  );
}

export default function Hero3DScene({
  pointerRef,
  scrollProgressRef,
  activeLayer,
  onSelectLayer,
  isDark,
  isVisible,
  dpr,
  isCompactDevice,
}: Hero3DSceneProps) {
  return (
    <Canvas
      dpr={dpr}
      frameloop={isVisible ? "always" : "never"}
      camera={{ position: [0, 0.25, 5.85], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <ambientLight intensity={isDark ? 0.92 : 0.95} />
      <hemisphereLight
        color={isDark ? "#B8CAFF" : "#FFF6EC"}
        groundColor={isDark ? "#1C1826" : "#DCE4F7"}
        intensity={isDark ? 0.95 : 0.8}
      />
      <directionalLight
        position={[5.5, 6.5, 5.5]}
        intensity={isDark ? 1.85 : 1.75}
        color={isDark ? "#FFF0DB" : "#FFF3E4"}
      />
      <directionalLight
        position={[-5, 2.5, -4]}
        intensity={isDark ? 1.3 : 0.95}
        color={isDark ? "#8FA8FF" : "#B6CEFF"}
      />

      <ModularSystemSculpture
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        activeLayer={activeLayer}
        onSelectLayer={onSelectLayer}
        isDark={isDark}
        isCompactDevice={isCompactDevice}
      />

      <ContactShadows
        position={[0, -1.78, 0]}
        opacity={isDark ? 0.35 : 0.22}
        scale={6.5}
        blur={2.4}
        far={3.5}
        frames={1}
      />
    </Canvas>
  );
}
