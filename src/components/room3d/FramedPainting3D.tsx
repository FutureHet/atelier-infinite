import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import type { Artwork } from '../../data/galleryData';
import { loadArtworkCanvasTexture } from './proceduralTextures';

interface FramedPainting3DProps {
  artwork: Artwork;
  position: [number, number, number];
  isSelected: boolean;
  onSelect: (artworkId: string) => void;
}

export function FramedPainting3D({
  artwork,
  position,
  isSelected,
  onSelect,
}: FramedPainting3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const spotLightRef = useRef<THREE.PointLight>(null);
  const [hovered, setHovered] = useState(false);
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  // Dimensions based on artwork aspect ratio
  const { artW, artH } = useMemo(() => {
    if (artwork.aspectRatio === 'portrait') return { artW: 1.75, artH: 2.25 };
    if (artwork.aspectRatio === 'square') return { artW: 2.0, artH: 2.0 };
    return { artW: 2.45, artH: 1.82 };
  }, [artwork.aspectRatio]);

  const matPadding = 0.22;
  const frameBorder = 0.14;
  const frameW = artW + matPadding * 2 + frameBorder * 2;
  const frameH = artH + matPadding * 2 + frameBorder * 2;

  useEffect(() => {
    let active = true;
    let loadedTex: THREE.CanvasTexture | null = null;

    loadArtworkCanvasTexture(artwork.imageSrc, artwork.palette).then((tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      loadedTex = tex;
      setTexture(tex);
    });

    return () => {
      active = false;
      loadedTex?.dispose();
    };
  }, [artwork.imageSrc, artwork.palette]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = 'pointer';
    }
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (groupRef.current) {
      const targetZ = position[2] + (isSelected ? 0.14 : hovered ? 0.07 : 0);
      groupRef.current.position.z = THREE.MathUtils.lerp(
        groupRef.current.position.z,
        targetZ,
        dt * 7,
      );
      const targetScale = isSelected ? 1.03 : hovered ? 1.015 : 1.0;
      const nextScale = THREE.MathUtils.lerp(
        groupRef.current.scale.x,
        targetScale,
        dt * 7,
      );
      groupRef.current.scale.setScalar(nextScale);
    }

    if (spotLightRef.current) {
      const targetIntensity = isSelected ? 4.2 : hovered ? 2.6 : 1.25;
      spotLightRef.current.intensity = THREE.MathUtils.lerp(
        spotLightRef.current.intensity,
        targetIntensity,
        dt * 6,
      );
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(artwork.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Soft architectural drop shadow on wall */}
      <mesh position={[0.04, -0.06, -0.02]}>
        <planeGeometry args={[frameW + 0.22, frameH + 0.22]} />
        <meshBasicMaterial
          color="#1c1917"
          transparent
          opacity={isSelected ? 0.22 : 0.14}
          depthWrite={false}
        />
      </mesh>

      {/* Outer Museum Frame (Deep Espresso / Charcoal Wood) */}
      <mesh position={[0, 0, 0.03]} castShadow receiveShadow>
        <boxGeometry args={[frameW, frameH, 0.09]} />
        <meshStandardMaterial
          color={isSelected ? '#241f1b' : '#2d2824'}
          roughness={0.55}
          metalness={0.12}
        />
      </mesh>

      {/* Subtle Brass Selection Trim */}
      {isSelected && (
        <mesh position={[0, 0, 0.032]}>
          <boxGeometry args={[frameW + 0.05, frameH + 0.05, 0.075]} />
          <meshStandardMaterial
            color="#c89e62"
            roughness={0.35}
            metalness={0.55}
            emissive="#b08852"
            emissiveIntensity={0.28}
          />
        </mesh>
      )}

      {/* Archival White Mat Board */}
      <mesh position={[0, 0, 0.078]} receiveShadow>
        <planeGeometry args={[artW + matPadding * 2, artH + matPadding * 2]} />
        <meshStandardMaterial color="#f9f6f0" roughness={0.88} />
      </mesh>

      {/* Painting Canvas */}
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[artW, artH]} />
        {texture ? (
          <meshStandardMaterial
            map={texture}
            roughness={0.62}
            metalness={0.04}
          />
        ) : (
          <meshStandardMaterial color={artwork.palette[0]} roughness={0.7} />
        )}
      </mesh>

      {/* Mounted Brass Picture Light Fixture */}
      <group position={[0, frameH / 2 + 0.26, 0.26]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 0.72, 16]} />
          <meshStandardMaterial
            color="#b9935a"
            metalness={0.65}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[0, 0, -0.14]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.28, 12]} />
          <meshStandardMaterial
            color="#9e7b47"
            metalness={0.65}
            roughness={0.35}
          />
        </mesh>
        <pointLight
          ref={spotLightRef}
          position={[0, -0.15, 0.25]}
          color="#fff1d6"
          intensity={1.5}
          distance={4.8}
          decay={2}
        />
      </group>

      {/* Minimalist Gallery Wall Plaque */}
      <Html
        position={[0, -frameH / 2 - 0.34, 0.04]}
        center
        distanceFactor={7.2}
        style={{ pointerEvents: 'none' }}
      >
        <div
          className={`whitespace-nowrap rounded-xl border px-3 py-1.5 text-center backdrop-blur-md transition duration-300 ${
            isSelected
              ? 'border-gallery-gold/60 bg-white/95 shadow-md'
              : 'border-gallery-ink/10 bg-white/80'
          }`}
        >
          <p className="font-serif text-sm font-semibold text-gallery-ink">
            {artwork.title}
          </p>
          <p className="text-[10px] text-gallery-muted">
            {artwork.year} · {artwork.dimensions.split('(')[0].trim()}
          </p>
        </div>
      </Html>
    </group>
  );
}
