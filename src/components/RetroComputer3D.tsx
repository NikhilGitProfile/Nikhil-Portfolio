"use client";

import React, { useMemo, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Environment, Lightformer, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

interface RetroComputerSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Generates a crisp CRT screen CanvasTexture with the NR motif,
 * glowing yellow UI wave, and subtle scanlines — zero external assets.
 */
function useCrtScreenTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 384;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    // Deep glossy CRT base
    const bg = ctx.createLinearGradient(0, 0, 512, 384);
    bg.addColorStop(0, "#14161B");
    bg.addColorStop(1, "#0B0C10");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 384);

    // Subtle soft yellow glow in the screen center
    const glow = ctx.createRadialGradient(256, 192, 16, 256, 192, 230);
    glow.addColorStop(0, "rgba(255, 201, 20, 0.24)");
    glow.addColorStop(1, "rgba(255, 201, 20, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 512, 384);

    // Top mini OS window bar
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fillRect(36, 32, 440, 32);
    ctx.fillStyle = "#FFC914";
    ctx.beginPath();
    ctx.arc(58, 48, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.arc(78, 48, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(98, 48, 6, 0, Math.PI * 2);
    ctx.fill();

    // Window frame outline
    ctx.strokeStyle = "rgba(255, 201, 20, 0.35)";
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 32, 440, 320);

    // Minimalist playful wave graphic
    ctx.strokeStyle = "#FFC914";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let x = 76; x <= 436; x += 6) {
      const t = (x - 76) / 360;
      const y = 212 + Math.sin(t * Math.PI * 2.5) * 44;
      if (x === 76) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Cute retro NR badge mark inside screen
    ctx.fillStyle = "#FFC914";
    ctx.font = "800 58px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("NR", 256, 146);

    // Bottom status bar pills
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.fillRect(76, 300, 120, 14);
    ctx.fillStyle = "#FFC914";
    ctx.fillRect(212, 300, 90, 14);
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fillRect(318, 300, 118, 14);

    // Subtle CRT horizontal scanlines
    ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
    for (let y = 0; y < 384; y += 6) {
      ctx.fillRect(0, y, 512, 2);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  return texture;
}

function RetroComputerModel({ scrollProgressRef }: RetroComputerSceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const screenTexture = useCrtScreenTexture();
  const smoothProgress = useRef(0);

  // Sculpted keyboard key positions generated once
  const keyPositions = useMemo(() => {
    const keys: Array<{ x: number; z: number; w: number; isAccent: boolean }> = [];
    const rows = 4;
    for (let r = 0; r < rows; r++) {
      const z = -0.22 + r * 0.15;
      if (r === 3) {
        // Bottom spacebar row
        keys.push({ x: -0.78, z, w: 0.22, isAccent: false });
        keys.push({ x: -0.5, z, w: 0.2, isAccent: false });
        keys.push({ x: 0.0, z, w: 0.66, isAccent: false });
        keys.push({ x: 0.52, z, w: 0.22, isAccent: false });
        keys.push({ x: 0.8, z, w: 0.22, isAccent: true });
      } else {
        const cols = r === 1 ? 9 : 10;
        const startX = -((cols - 1) * 0.19) / 2;
        for (let c = 0; c < cols; c++) {
          const isEnter = r === 1 && c === cols - 1;
          keys.push({
            x: startX + c * 0.19 + (isEnter ? 0.07 : 0),
            z,
            w: isEnter ? 0.28 : 0.145,
            isAccent: isEnter,
          });
        }
      }
    }
    return keys;
  }, []);

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const clampedDelta = Math.min(delta, 0.05);
    // Smoothly interpolate toward scroll progress
    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      scrollProgressRef.current,
      Math.min(1, clampedDelta * 7.5)
    );
    const p = smoothProgress.current;
    const elapsed = state.clock.elapsedTime;

    // Dramatic scroll-driven rotation across a tasteful 3/4 -> front -> 3/4 arc
    const targetRotY = -0.68 + p * 1.48;
    const targetRotX = 0.06 + Math.sin(p * Math.PI) * -0.06;
    const targetRotZ = Math.sin(p * Math.PI * 2) * 0.035;

    rootRef.current.rotation.y = targetRotY + Math.sin(elapsed * 0.55) * 0.04;
    rootRef.current.rotation.x = targetRotX + Math.cos(elapsed * 0.45) * 0.02;
    rootRef.current.rotation.z = targetRotZ;
    rootRef.current.position.y = -0.08 + Math.sin(elapsed * 0.9) * 0.055;
  });

  return (
    <group ref={rootRef} scale={0.94} position={[0, 0.08, 0]}>
      {/* Main CRT body shell (warm cream retro plastic) */}
      <RoundedBox
        args={[2.35, 2.55, 1.95]}
        radius={0.18}
        smoothness={6}
        position={[0, 0.48, -0.15]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#F3EFE4" roughness={0.42} metalness={0.04} />
      </RoundedBox>

      {/* Recessed front lower chin step */}
      <RoundedBox
        args={[2.22, 0.48, 0.16]}
        radius={0.06}
        smoothness={4}
        position={[0, -0.5, 0.78]}
      >
        <meshStandardMaterial color="#E7E2D4" roughness={0.5} metalness={0.04} />
      </RoundedBox>

      {/* Dark recessed monitor bezel frame */}
      <RoundedBox
        args={[1.88, 1.46, 0.18]}
        radius={0.1}
        smoothness={5}
        position={[0, 0.76, 0.77]}
      >
        <meshStandardMaterial color="#23252C" roughness={0.38} metalness={0.08} />
      </RoundedBox>

      {/* Glowing CRT Screen surface */}
      <mesh position={[0, 0.76, 0.865]}>
        <planeGeometry args={[1.64, 1.22]} />
        {screenTexture ? (
          <meshStandardMaterial
            map={screenTexture}
            emissive="#FFC914"
            emissiveMap={screenTexture}
            emissiveIntensity={0.32}
            roughness={0.14}
            metalness={0.15}
          />
        ) : (
          <meshStandardMaterial color="#17181C" emissive="#FFC914" emissiveIntensity={0.18} />
        )}
      </mesh>

      {/* Floppy disk slot */}
      <RoundedBox
        args={[0.92, 0.085, 0.08]}
        radius={0.02}
        smoothness={3}
        position={[0.35, -0.18, 0.81]}
      >
        <meshStandardMaterial color="#17181C" roughness={0.65} />
      </RoundedBox>
      {/* Tiny yellow power LED + eject button */}
      <mesh position={[-0.78, -0.18, 0.84]}>
        <boxGeometry args={[0.16, 0.12, 0.05]} />
        <meshStandardMaterial color="#FFC914" emissive="#FFC914" emissiveIntensity={0.55} />
      </mesh>
      <mesh position={[-0.56, -0.18, 0.83]}>
        <sphereGeometry args={[0.032, 16, 16]} />
        <meshStandardMaterial color="#34D399" emissive="#34D399" emissiveIntensity={0.9} />
      </mesh>

      {/* Little sculpted brand badge bar */}
      <mesh position={[-0.7, -0.49, 0.865]}>
        <boxGeometry args={[0.42, 0.08, 0.02]} />
        <meshStandardMaterial color="#17181C" roughness={0.4} />
      </mesh>

      {/* Side cooling vent louvers (left & right) */}
      {[-1.18, 1.18].map((sideX) => (
        <group key={sideX} position={[sideX, 0.9, -0.25]}>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[0, -0.32 + i * 0.16, 0]}>
              <boxGeometry args={[0.04, 0.055, 0.95]} />
              <meshStandardMaterial color="#D5CEBD" roughness={0.6} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Back CRT hump detail for appealing rear/3/4 silhouette */}
      <RoundedBox
        args={[1.6, 1.45, 0.55]}
        radius={0.14}
        smoothness={5}
        position={[0, 0.65, -1.16]}
      >
        <meshStandardMaterial color="#E6E1D3" roughness={0.48} />
      </RoundedBox>

      {/* Sloped retro keyboard base floating slightly in front */}
      <group position={[0, -0.96, 1.38]} rotation={[0.14, 0, 0]}>
        <RoundedBox
          args={[2.32, 0.19, 0.86]}
          radius={0.07}
          smoothness={5}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#F3EFE4" roughness={0.44} metalness={0.04} />
        </RoundedBox>

        {/* Keyboard recessed deck */}
        <RoundedBox
          args={[2.12, 0.06, 0.72]}
          radius={0.03}
          smoothness={3}
          position={[0, 0.08, 0]}
        >
          <meshStandardMaterial color="#DED8C8" roughness={0.56} />
        </RoundedBox>

        {/* Individual sculpted keycaps */}
        {keyPositions.map((k, idx) => (
          <RoundedBox
            key={idx}
            args={[k.w, 0.085, 0.115]}
            radius={0.02}
            smoothness={2}
            position={[k.x, 0.13, k.z]}
          >
            <meshStandardMaterial
              color={k.isAccent ? "#FFC914" : "#FFFFFF"}
              roughness={0.35}
            />
          </RoundedBox>
        ))}
      </group>

      {/* Tiny cute retro mouse beside the keyboard */}
      <group position={[1.48, -0.96, 1.38]}>
        <RoundedBox args={[0.38, 0.16, 0.58]} radius={0.08} smoothness={5} castShadow>
          <meshStandardMaterial color="#F3EFE4" roughness={0.42} />
        </RoundedBox>
        <mesh position={[0, 0.082, -0.15]}>
          <boxGeometry args={[0.24, 0.025, 0.16]} />
          <meshStandardMaterial color="#17181C" roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

interface RetroComputer3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
  onReady?: () => void;
}

export default function RetroComputer3D({
  scrollProgressRef,
  onReady,
}: RetroComputer3DProps) {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 2]}
      camera={{ position: [0, 0.25, 6.75], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => {
        onReady?.();
      }}
      className="h-full w-full"
    >
      {/* Clean studio lighting without external HDR fetches */}
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.7}
        color="#FFFDF5"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-6, 3, -3]} intensity={0.65} color="#FFC914" />
      <pointLight position={[0, 2, 4]} intensity={0.55} color="#FFFFFF" />

      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.8}
          position={[0, 6, 4]}
          scale={[10, 4, 1]}
          color="#FFFFFF"
        />
        <Lightformer
          form="circle"
          intensity={2.2}
          position={[-5, 2, 2]}
          scale={5}
          color="#FFE37A"
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          position={[6, -1, -2]}
          scale={[6, 6, 1]}
          color="#FFF7D1"
        />
      </Environment>

      <RetroComputerModel scrollProgressRef={scrollProgressRef} />

      <ContactShadows
        position={[0, -1.52, 0.35]}
        opacity={0.32}
        scale={7.5}
        blur={2.4}
        far={4}
        color="#574100"
      />
    </Canvas>
  );
}
