import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function ParticleField() {
  const ref = useRef();
  const particleCount = 2000;

  const { positions, colors, speeds } = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);

    // New vibrant colors for particles
    const color1 = new THREE.Color("#ff6ec7"); // Pink
    const color2 = new THREE.Color("#7ee8fa"); // Light Cyan
    const color3 = new THREE.Color("#ffd700"); // Gold

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;

      speeds[i] = Math.random() * 0.02 + 0.01;

      const r = Math.random();
      const mixedColor = r < 0.33 ? color1 : r < 0.66 ? color2 : color3;

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    return { positions, colors, speeds };
  }, []);

  const mouse = useRef({ x: 0, y: 0 });
  window.addEventListener("mousemove", (e) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  useFrame(() => {
    if (!ref.current) return;

    const posArray = ref.current.geometry.attributes.position.array;

    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3 + 2] += speeds[i];

      // Interactive sway with mouse
      posArray[i * 3] += mouse.current.x * 0.05;
      posArray[i * 3 + 1] += mouse.current.y * 0.05;

      // Reset particles
      if (posArray[i * 3 + 2] > 25) {
        posArray[i * 3 + 2] = -25;
        posArray[i * 3] = (Math.random() - 0.5) * 50;
        posArray[i * 3 + 1] = (Math.random() - 0.5) * 50;
      }
    }

    ref.current.geometry.attributes.position.needsUpdate = true;
    ref.current.rotation.y += 0.0005;
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.12}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

const InteractiveBackground = () => {
  return (
    <div className="bg-wrapper">
      <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
        <ambientLight intensity={0.8} />
        <ParticleField />
      </Canvas>
    </div>
  );
};

export default InteractiveBackground;
