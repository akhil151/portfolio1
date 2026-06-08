import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Procedurally generate a glowing circle texture to avoid loading external assets.
const createParticleTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
  gradient.addColorStop(0.5, 'rgba(0, 242, 254, 0.4)'); // Cyber cyan glow
  gradient.addColorStop(1, 'rgba(0, 242, 254, 0)');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
};

// Main R3F Particle System Component
const ParticleConstellation = ({ scrollProgress, recruiterMode }) => {
  const pointsRef = useRef();
  const lineRef = useRef();
  
  const count = 1200; // Optimal count for density and 60fps performance
  const texture = useMemo(() => createParticleTexture(), []);

  // Generate coordinates for all 5 states
  const states = useMemo(() => {
    const s1 = new Float32Array(count * 3); // Neural Net
    const s2 = new Float32Array(count * 3); // Code Universe
    const s3 = new Float32Array(count * 3); // Projects Hologram Plates
    const s4 = new Float32Array(count * 3); // Timeline Data Stream
    const s5 = new Float32Array(count * 3); // Energy Sphere

    // Helper: Random point on sphere
    const randomOnSphere = (radius, outArr, index) => {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      outArr[index] = radius * Math.sin(phi) * Math.cos(theta);
      outArr[index + 1] = radius * Math.sin(phi) * Math.sin(theta);
      outArr[index + 2] = radius * Math.cos(phi);
    };

    // Helper: Random point in cylinder
    const randomInCylinder = (radius, height, outArr, index) => {
      const angle = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * radius;
      outArr[index] = r * Math.cos(angle);
      outArr[index + 1] = (Math.random() - 0.5) * height;
      outArr[index + 2] = r * Math.sin(angle);
    };

    // Helper: Random point on a flat grid panel
    const randomOnPanel = (width, height, center, outArr, index) => {
      outArr[index] = center.x + (Math.random() - 0.5) * width;
      outArr[index + 1] = center.y + (Math.random() - 0.5) * height;
      outArr[index + 2] = center.z + (Math.random() - 0.5) * 0.1;
    };

    for (let i = 0; i < count; i++) {
      const idx = i * 3;

      // --- STATE 1: NEURAL NETWORK ---
      // Distribute particles across three main layers/nodes (Input, Hidden, Output)
      const layer = i % 3;
      let layerX = -4;
      if (layer === 1) layerX = 0;
      if (layer === 2) layerX = 4;
      
      const spreadY = (layer === 1 ? 4 : 3) * (Math.random() - 0.5);
      const spreadZ = 2 * (Math.random() - 0.5);
      
      s1[idx] = layerX + (Math.random() - 0.5) * 0.8;
      s1[idx + 1] = spreadY;
      s1[idx + 2] = spreadZ;

      // --- STATE 2: CODE UNIVERSE ---
      // Spread into an expansive cylindrical space representing a galaxy of nodes
      randomInCylinder(7, 8, s2, idx);

      // --- STATE 3: PROJECTS HOLOGRAMS ---
      // Condense into 3 glowing floating rectangles (representing case studies)
      const panel = i % 3;
      if (panel === 0) {
        randomOnPanel(2.2, 3.2, { x: -3.2, y: 0, z: 0 }, s3, idx);
      } else if (panel === 1) {
        randomOnPanel(2.2, 3.2, { x: 0, y: 0, z: 0 }, s3, idx);
      } else {
        randomOnPanel(2.2, 3.2, { x: 3.2, y: 0, z: 0 }, s3, idx);
      }

      // --- STATE 4: TIMELINE ---
      // Twin vertical helix data stream flowing on the sides
      const side = i % 2 === 0 ? -1 : 1;
      const angle = (i / count) * Math.PI * 25;
      const yVal = ((i / count) - 0.5) * 9;
      s4[idx] = side * 3.5 + Math.sin(angle) * 0.5;
      s4[idx + 1] = yVal;
      s4[idx + 2] = Math.cos(angle) * 0.5;

      // --- STATE 5: ENERGY SPHERE ---
      // Pure sphere shell that will pulse via vertex displacement
      randomOnSphere(2.0, s5, idx);
    }

    return { s1, s2, s3, s4, s5 };
  }, [count]);

  // Set initial position attribute
  const initialPositions = useMemo(() => new Float32Array(count * 3), [count]);
  
  // Dynamic lines array for the Neural Net
  // We pre-calculate indexes of connected pairs for Section 1
  const lineIndices = useMemo(() => {
    const indices = [];
    const maxConnections = 180;
    let connections = 0;
    
    // Connect particles that are close together in State 1
    for (let i = 0; i < count && connections < maxConnections; i += 4) {
      for (let j = i + 1; j < count && connections < maxConnections; j += 4) {
        const dx = states.s1[i*3] - states.s1[j*3];
        const dy = states.s1[i*3+1] - states.s1[j*3+1];
        const dz = states.s1[i*3+2] - states.s1[j*3+2];
        const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
        
        if (dist < 1.8) {
          indices.push(i, j);
          connections++;
        }
      }
    }
    return new Uint16Array(indices);
  }, [states, count]);

  // Keep track of internal animation variables
  const tempPositions = useMemo(() => new Float32Array(count * 3), [count]);

  useEffect(() => {
    // Set initial positions to state 1
    for (let i = 0; i < count * 3; i++) {
      tempPositions[i] = states.s1[i];
    }
  }, [states, tempPositions, count]);

  // Update positions in frame loop based on scrollProgress
  useFrame((state) => {
    if (recruiterMode) return; // Freeze 3D in recruiter mode

    const geom = pointsRef.current?.geometry;
    if (!geom) return;

    const positionsAttr = geom.attributes.position;
    const time = state.clock.getElapsedTime();

    // Map scrollProgress (0 to 1) to segment interpolations
    // We have 5 states, meaning 4 transition zones:
    // Section 1: 0.0 to 0.25 (s1 -> s2)
    // Section 2: 0.25 to 0.50 (s2 -> s3)
    // Section 3: 0.50 to 0.75 (s3 -> s4)
    // Section 4: 0.75 to 1.00 (s4 -> s5)
    const p = scrollProgress * 4;
    const stage = Math.floor(p);
    const progressInStage = p - stage;

    let targetArray;
    if (stage === 0) {
      // s1 -> s2
      targetArray = { from: states.s1, to: states.s2, progress: progressInStage };
    } else if (stage === 1) {
      // s2 -> s3
      targetArray = { from: states.s2, to: states.s3, progress: progressInStage };
    } else if (stage === 2) {
      // s3 -> s4
      targetArray = { from: states.s3, to: states.s4, progress: progressInStage };
    } else {
      // s4 -> s5 / stay on s5
      targetArray = { from: states.s4, to: states.s5, progress: Math.min(progressInStage, 1.0) };
    }

    const lerpSpeed = 0.08;

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      
      // Calculate active base target coordinate
      const tX = targetArray.from[idx] * (1 - targetArray.progress) + targetArray.to[idx] * targetArray.progress;
      const tY = targetArray.from[idx+1] * (1 - targetArray.progress) + targetArray.to[idx+1] * targetArray.progress;
      const tZ = targetArray.from[idx+2] * (1 - targetArray.progress) + targetArray.to[idx+2] * targetArray.progress;

      // Add ambient micro-noise (float effect)
      let noiseX = Math.sin(time * 0.4 + i) * 0.04;
      let noiseY = Math.cos(time * 0.3 + i) * 0.04;
      let noiseZ = Math.sin(time * 0.5 + i) * 0.04;

      // If in Section 5 (Energy Sphere), add vertex displacement noise
      if (scrollProgress > 0.75) {
        const sphereStageProgress = (scrollProgress - 0.75) * 4; // 0 to 1
        const sphereFreq = 3.0;
        const sphereAmp = 0.3 * sphereStageProgress;
        const distFromCenter = Math.sqrt(tX*tX + tY*tY + tZ*tZ) || 1;
        const wave = Math.sin(time * 3 + (tX + tY + tZ) * sphereFreq) * sphereAmp;
        
        noiseX += (tX / distFromCenter) * wave;
        noiseY += (tY / distFromCenter) * wave;
        noiseZ += (tZ / distFromCenter) * wave;
      }

      // Smoothly interpolate current particle position towards target
      tempPositions[idx] += (tX + noiseX - tempPositions[idx]) * lerpSpeed;
      tempPositions[idx+1] += (tY + noiseY - tempPositions[idx+1]) * lerpSpeed;
      tempPositions[idx+2] += (tZ + noiseZ - tempPositions[idx+2]) * lerpSpeed;

      positionsAttr.array[idx] = tempPositions[idx];
      positionsAttr.array[idx+1] = tempPositions[idx+1];
      positionsAttr.array[idx+2] = tempPositions[idx+2];
    }
    
    positionsAttr.needsUpdate = true;

    // Line segments sync (only visible during Section 1/2)
    const lineGeom = lineRef.current?.geometry;
    if (lineGeom) {
      const linePositions = lineGeom.attributes.position.array;
      const lineIndicesArray = lineGeom.index.array;
      
      // Update line segments positions based on their connected particle coordinate
      for (let k = 0; k < lineIndicesArray.length; k++) {
        const pIdx = lineIndicesArray[k] * 3;
        linePositions[k * 3] = tempPositions[pIdx];
        linePositions[k * 3 + 1] = tempPositions[pIdx + 1];
        linePositions[k * 3 + 2] = tempPositions[pIdx + 2];
      }
      lineGeom.attributes.position.needsUpdate = true;

      // Fade out lines based on scroll progress (line segment material opacity)
      // Lines are visible at scrollProgress = 0, fully hidden at scrollProgress >= 0.25
      const lineOpacity = Math.max(0, 1 - (scrollProgress * 4.0));
      lineRef.current.material.opacity = lineOpacity * 0.15; // Soft line opacity
      lineRef.current.material.transparent = true;
    }

    // Slow cinematic camera movements based on scroll stage
    // Standard rotation on Hero, travel down in Code Universe
    const angleX = time * 0.02 + scrollProgress * 0.4;
    const angleY = time * 0.03 + scrollProgress * 0.2;
    pointsRef.current.rotation.y = angleY;
    pointsRef.current.rotation.x = angleX;

    if (lineRef.current) {
      lineRef.current.rotation.y = angleY;
      lineRef.current.rotation.x = angleX;
    }
  });

  return (
    <>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[initialPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.16}
          map={texture}
          transparent={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          opacity={0.8}
        />
      </points>

      {/* Render connections for Neural Network */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array(lineIndices.length * 3), 3]}
          />
          <bufferAttribute
            attach="index"
            args={[lineIndices, 1]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#00f2fe"
          linewidth={1}
          opacity={0.15}
          transparent={true}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </>
  );
};

// Main Canvas Wrapper
export default function ThreeCanvas({ scrollProgress, recruiterMode }) {
  if (recruiterMode) return null; // Unmount completely in recruiter mode for max performance

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none bg-obsidian z-0">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 60 }}
        gl={{ antialias: false, alpha: false }} // Turn off antialiasing for maximum scroll performance
        dpr={[1, 1.5]} // Limit device pixel ratio to 1.5 max for performance
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 5]} intensity={1.0} />
        <pointLight position={[-4, 4, -4]} color="#7f00ff" intensity={1.5} />
        <pointLight position={[4, -4, 4]} color="#00f2fe" intensity={1.5} />
        
        <ParticleConstellation scrollProgress={scrollProgress} recruiterMode={recruiterMode} />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian opacity-80" />
    </div>
  );
}
