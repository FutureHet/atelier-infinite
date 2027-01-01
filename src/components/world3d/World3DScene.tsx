import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { Artwork, WorldTheme } from '../../data/galleryData';

interface World3DSceneProps {
  artwork: Artwork;
  lookRef: React.MutableRefObject<{ yaw: number; pitch: number; fov: number }>;
  isMotionPaused: boolean;
}

function createSkyDomeTexture(theme: WorldTheme, palette: [string, string, string]): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);

    switch (theme) {
      case 'autumn-moon':
        grad.addColorStop(0, '#0b101d');
        grad.addColorStop(0.42, '#1c2940');
        grad.addColorStop(0.64, '#59423a');
        grad.addColorStop(0.82, '#2d1c17');
        grad.addColorStop(1, '#120d0e');
        break;
      case 'beach':
        grad.addColorStop(0, '#1e3e4d');
        grad.addColorStop(0.36, '#487482');
        grad.addColorStop(0.52, '#e4a373');
        grad.addColorStop(0.6, '#f8e3c5');
        grad.addColorStop(0.74, '#244b5a');
        grad.addColorStop(1, '#132730');
        break;
      case 'monsoon':
        grad.addColorStop(0, '#172226');
        grad.addColorStop(0.45, '#2d4044');
        grad.addColorStop(0.65, '#465c5d');
        grad.addColorStop(1, '#141c1d');
        break;
      case 'dawn':
        grad.addColorStop(0, '#8ca4b5');
        grad.addColorStop(0.42, '#d8d5cf');
        grad.addColorStop(0.58, '#e8cbb0');
        grad.addColorStop(0.74, '#8d969c');
        grad.addColorStop(1, '#4c555c');
        break;
      case 'lantern':
        grad.addColorStop(0, '#0c0a0a');
        grad.addColorStop(0.48, '#231712');
        grad.addColorStop(0.68, '#4d2b18');
        grad.addColorStop(1, '#0d0908');
        break;
      case 'driftwood':
        grad.addColorStop(0, '#5a5550');
        grad.addColorStop(0.48, '#a69a8d');
        grad.addColorStop(0.64, '#d9cfc3');
        grad.addColorStop(1, '#36312d');
        break;
      case 'abstract':
        grad.addColorStop(0, '#e8e2d8');
        grad.addColorStop(0.55, '#d8cbb8');
        grad.addColorStop(1, '#2a2623');
        break;
      case 'modernism':
        grad.addColorStop(0, '#223849');
        grad.addColorStop(0.48, '#ece5da');
        grad.addColorStop(0.72, '#d7b57d');
        grad.addColorStop(1, '#2a221f');
        break;
      default:
        grad.addColorStop(0, palette[0]);
        grad.addColorStop(0.55, palette[1]);
        grad.addColorStop(1, palette[2]);
    }

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle starry sky for nocturnal themes
    if (theme === 'autumn-moon' || theme === 'lantern') {
      for (let i = 0; i < 320; i++) {
        const x = (i * 197) % canvas.width;
        const y = (i * 89) % (canvas.height * 0.48);
        const r = i % 7 === 0 ? 1.7 : 0.9;
        ctx.fillStyle = `rgba(255, 248, 232, ${0.35 + (i % 6) * 0.1})`;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function LookAroundCamera({
  lookRef,
  isMotionPaused,
}: {
  lookRef: React.MutableRefObject<{ yaw: number; pitch: number; fov: number }>;
  isMotionPaused: boolean;
}) {
  const { camera } = useThree();
  const smoothYaw = useRef(0);
  const smoothPitch = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!isMotionPaused) {
      lookRef.current.yaw += dt * 0.035;
    }

    smoothYaw.current = THREE.MathUtils.lerp(smoothYaw.current, lookRef.current.yaw, dt * 6);
    smoothPitch.current = THREE.MathUtils.lerp(smoothPitch.current, lookRef.current.pitch, dt * 6);

    const euler = new THREE.Euler(smoothPitch.current, smoothYaw.current, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = THREE.MathUtils.lerp(camera.fov, lookRef.current.fov, dt * 6);
      if (Math.abs(nextFov - camera.fov) > 0.05) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

function AnimatedParticles({
  count,
  color,
  size,
  mode,
  isMotionPaused,
}: {
  count: number;
  color: string;
  size: number;
  mode: 'leaves' | 'rain' | 'mist' | 'embers' | 'motes';
  isMotionPaused: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const angle = ((i * 137.5) % 360) * (Math.PI / 180);
      const radius = 5 + ((i * 19) % 18);
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = -4 + ((i * 23) % 16);
      pos[i * 3 + 2] = Math.sin(angle) * radius;
      spd[i] = 0.4 + ((i * 13) % 10) * 0.12;
    }
    return { positions: pos, speeds: spd };
  }, [count]);

  useFrame((state, delta) => {
    if (isMotionPaused || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      const s = speeds[i];

      if (mode === 'rain') {
        arr[idx + 1] -= dt * (11 + s * 6);
        arr[idx] -= dt * 1.4;
        if (arr[idx + 1] < -4) {
          arr[idx + 1] = 12;
          arr[idx] += 2.2;
        }
      } else if (mode === 'leaves') {
        arr[idx + 1] -= dt * (0.65 + s * 0.35);
        arr[idx] += Math.sin(t * 0.9 + i) * dt * 0.7;
        if (arr[idx + 1] < -4) arr[idx + 1] = 11;
      } else if (mode === 'embers') {
        arr[idx + 1] += dt * (0.45 + s * 0.3);
        arr[idx] += Math.cos(t * 0.8 + i) * dt * 0.35;
        if (arr[idx + 1] > 11) arr[idx + 1] = -3;
      } else {
        arr[idx] += Math.sin(t * 0.25 + i) * dt * 0.25;
        arr[idx + 1] += Math.cos(t * 0.2 + i) * dt * 0.12;
      }
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={mode === 'rain' ? 0.55 : 0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function OceanWaves({ isMotionPaused }: { isMotionPaused: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (isMotionPaused || !meshRef.current) return;
    const geom = meshRef.current.geometry as THREE.PlaneGeometry;
    const pos = geom.attributes.position as THREE.BufferAttribute;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z =
        Math.sin(x * 0.35 + t * 1.1) * 0.26 +
        Math.cos(y * 0.45 + t * 0.85) * 0.2;
      pos.setZ(i, z);
    }
    pos.needsUpdate = true;
    geom.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.6, 0]}>
      <planeGeometry args={[76, 76, 48, 48]} />
      <meshStandardMaterial
        color="#235061"
        roughness={0.28}
        metalness={0.35}
        emissive="#1a3440"
        emissiveIntensity={0.35}
      />
    </mesh>
  );
}

function ThemeEnvironment({
  theme,
  palette,
  isMotionPaused,
}: {
  theme: WorldTheme;
  palette: [string, string, string];
  isMotionPaused: boolean;
}) {
  const floatingGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (isMotionPaused || !floatingGroupRef.current) return;
    floatingGroupRef.current.rotation.y = state.clock.getElapsedTime() * 0.06;
  });

  if (theme === 'autumn-moon') {
    return (
      <group>
        {/* Full Glowing Moon */}
        <mesh position={[0, 7.5, -24]}>
          <sphereGeometry args={[3.4, 32, 32]} />
          <meshBasicMaterial color="#fbf2e0" />
        </mesh>
        <mesh position={[0, 7.5, -24.5]}>
          <sphereGeometry args={[5.8, 32, 32]} />
          <meshBasicMaterial color="#e8b882" transparent opacity={0.18} />
        </mesh>

        {/* 360° Misty Forest Silhouette Ring */}
        {Array.from({ length: 28 }).map((_, i) => {
          const angle = (i / 28) * Math.PI * 2;
          const r = 19 + (i % 3) * 2.5;
          const h = 6 + (i % 4) * 2.2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * r, -3.5 + h / 2, Math.sin(angle) * r]}
            >
              <coneGeometry args={[1.6 + (i % 2) * 0.6, h, 7]} />
              <meshStandardMaterial color="#1f1719" roughness={0.95} />
            </mesh>
          );
        })}

        {/* Ground Mist Plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.5, 0]}>
          <circleGeometry args={[34, 48]} />
          <meshStandardMaterial color="#231a18" roughness={0.9} />
        </mesh>

        <AnimatedParticles
          count={220}
          color="#d98245"
          size={0.22}
          mode="leaves"
          isMotionPaused={isMotionPaused}
        />
      </group>
    );
  }

  if (theme === 'beach') {
    return (
      <group>
        {/* Setting Sun over Ocean */}
        <mesh position={[0, 2.8, -28]}>
          <sphereGeometry args={[3.2, 32, 32]} />
          <meshBasicMaterial color="#fff0d4" />
        </mesh>
        <mesh position={[0, 2.8, -28.5]}>
          <sphereGeometry args={[6.4, 32, 32]} />
          <meshBasicMaterial color="#e49d6a" transparent opacity={0.22} />
        </mesh>
        <pointLight position={[0, 4, -18]} color="#ffbe85" intensity={8} distance={50} />
        <OceanWaves isMotionPaused={isMotionPaused} />
        <AnimatedParticles
          count={160}
          color="#f7e8d6"
          size={0.18}
          mode="mist"
          isMotionPaused={isMotionPaused}
        />
      </group>
    );
  }

  if (theme === 'monsoon') {
    return (
      <group>
        {/* Warm Courtyard Lantern Arch */}
        <mesh position={[0, 1.5, -15]}>
          <boxGeometry args={[4.5, 7, 0.6]} />
          <meshStandardMaterial color="#202a2c" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.2, -14.6]}>
          <planeGeometry args={[2.3, 4.4]} />
          <meshBasicMaterial color="#ebb067" />
        </mesh>
        <pointLight position={[0, 1.5, -12]} color="#f0ae60" intensity={10} distance={28} />

        {/* Wet Reflective Courtyard Slate Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.8, 0]}>
          <circleGeometry args={[30, 48]} />
          <meshStandardMaterial color="#1d2729" roughness={0.15} metalness={0.55} />
        </mesh>

        {/* Rippling Water Rings */}
        {[3.2, 6.4, 9.8].map((radius) => (
          <mesh key={radius} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.74, -4]}>
            <ringGeometry args={[radius, radius + 0.08, 48]} />
            <meshBasicMaterial color="#d8a263" transparent opacity={0.28} />
          </mesh>
        ))}

        <AnimatedParticles
          count={380}
          color="#c8d8d6"
          size={0.14}
          mode="rain"
          isMotionPaused={isMotionPaused}
        />
      </group>
    );
  }

  if (theme === 'lantern') {
    return (
      <group ref={floatingGroupRef}>
        {Array.from({ length: 18 }).map((_, i) => {
          const angle = (i / 18) * Math.PI * 2;
          const r = 9 + (i % 4) * 3.5;
          const y = -1 + (i % 5) * 1.9;
          return (
            <group key={i} position={[Math.cos(angle) * r, y, Math.sin(angle) * r]}>
              <mesh>
                <cylinderGeometry args={[0.35, 0.28, 0.72, 16]} />
                <meshStandardMaterial
                  color="#f5c678"
                  emissive="#d98336"
                  emissiveIntensity={1.6}
                  roughness={0.4}
                />
              </mesh>
            </group>
          );
        })}
        <pointLight position={[0, 2, 0]} color="#f4b668" intensity={5} distance={26} />
        <AnimatedParticles
          count={220}
          color="#f6cf8a"
          size={0.16}
          mode="embers"
          isMotionPaused={isMotionPaused}
        />
      </group>
    );
  }

  if (theme === 'abstract' || theme === 'modernism') {
    return (
      <group ref={floatingGroupRef}>
        {Array.from({ length: 14 }).map((_, i) => {
          const angle = (i / 14) * Math.PI * 2;
          const r = 11 + (i % 3) * 3;
          const color = palette[i % 3];
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * r, -1.5 + (i % 4) * 1.6, Math.sin(angle) * r]}
              rotation={[0.2 * i, angle, 0.15 * i]}
            >
              <boxGeometry args={[2.2, 3.4, 0.18]} />
              <meshStandardMaterial color={color} roughness={0.45} metalness={0.15} />
            </mesh>
          );
        })}
        <mesh position={[0, 0, -14]}>
          <torusGeometry args={[4.2, 0.12, 16, 64]} />
          <meshStandardMaterial color={palette[0]} roughness={0.4} metalness={0.35} />
        </mesh>
        <AnimatedParticles
          count={140}
          color={palette[2]}
          size={0.16}
          mode="motes"
          isMotionPaused={isMotionPaused}
        />
      </group>
    );
  }

  // Dawn & Driftwood serene atmospheric horizons
  return (
    <group>
      <mesh position={[0, 1.8, -26]}>
        <sphereGeometry args={[4.5, 32, 32]} />
        <meshBasicMaterial color={palette[2]} transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3, 0]}>
        <circleGeometry args={[36, 48]} />
        <meshStandardMaterial color={palette[0]} roughness={0.7} />
      </mesh>
      <AnimatedParticles
        count={180}
        color={palette[2]}
        size={0.18}
        mode="mist"
        isMotionPaused={isMotionPaused}
      />
    </group>
  );
}

export function World3DScene({
  artwork,
  lookRef,
  isMotionPaused,
}: World3DSceneProps) {
  const skyTexture = useMemo(
    () => createSkyDomeTexture(artwork.worldTheme, artwork.palette),
    [artwork.worldTheme, artwork.palette],
  );

  useEffect(() => {
    return () => skyTexture.dispose();
  }, [skyTexture]);

  return (
    <>
      <ambientLight intensity={0.65} color="#fff7eb" />
      <directionalLight position={[6, 12, 8]} intensity={1.1} color="#fff3df" />

      {/* 360° Procedural Sky Dome */}
      <mesh scale={[-1, 1, 1]}>
        <sphereGeometry args={[42, 48, 32]} />
        <meshBasicMaterial map={skyTexture} side={THREE.BackSide} />
      </mesh>

      <ThemeEnvironment
        theme={artwork.worldTheme}
        palette={artwork.palette}
        isMotionPaused={isMotionPaused}
      />

      <LookAroundCamera lookRef={lookRef} isMotionPaused={isMotionPaused} />
    </>
  );
}
