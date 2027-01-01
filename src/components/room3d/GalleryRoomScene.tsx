import { useEffect, useMemo } from 'react';
import type { Artwork, Room } from '../../data/galleryData';
import type { CameraMode } from '../../store/useGalleryStore';
import { createOakFloorTexture, createPlasterTexture } from './proceduralTextures';
import { FramedPainting3D } from './FramedPainting3D';
import { CameraRig } from './CameraRig';

interface GalleryRoomSceneProps {
  room: Room;
  artworks: Artwork[];
  selectedArtworkId: string;
  cameraMode: CameraMode;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  onSelectArtwork: (artworkId: string) => void;
}

export function GalleryRoomScene({
  room,
  artworks,
  selectedArtworkId,
  cameraMode,
  pointerRef,
  reducedMotion,
  onSelectArtwork,
}: GalleryRoomSceneProps) {
  const oakTexture = useMemo(
    () => createOakFloorTexture(room.floorTone),
    [room.floorTone],
  );
  const plasterTexture = useMemo(
    () => createPlasterTexture(room.wallColor),
    [room.wallColor],
  );

  useEffect(() => {
    return () => {
      oakTexture.dispose();
      plasterTexture.dispose();
    };
  }, [oakTexture, plasterTexture]);

  const selectedIndex = Math.max(
    0,
    artworks.findIndex((a) => a.id === selectedArtworkId),
  );

  // Evenly space paintings along the main gallery wall
  const artworkPositions = useMemo<[number, number, number][]>(() => {
    const count = artworks.length;
    if (count === 1) return [[0, 2.05, -3.55]];
    const spacing = count === 2 ? 3.85 : 3.2;
    const totalWidth = (count - 1) * spacing;
    return artworks.map((_, idx) => [
      -totalWidth / 2 + idx * spacing,
      2.05,
      -3.55,
    ]);
  }, [artworks]);

  return (
    <>
      <color attach="background" args={[room.wallColor]} />
      <fog attach="fog" args={[room.wallColor, 11, 24]} />

      {/* Sunlit Architectural Lighting */}
      <hemisphereLight args={['#fffdf8', '#c8b398', 1.15]} />
      <directionalLight
        position={[2.5, 7.5, 4.5]}
        intensity={1.35}
        color="#fff9ee"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0005}
      />
      <ambientLight intensity={0.38} color="#f8f3eb" />

      {/* Warm Oak Plank Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0.5]}
        receiveShadow
      >
        <planeGeometry args={[18, 16]} />
        <meshStandardMaterial
          map={oakTexture}
          roughness={0.58}
          metalness={0.05}
        />
      </mesh>

      {/* Main Exhibition Plaster Wall */}
      <mesh position={[0, 2.8, -3.65]} receiveShadow>
        <planeGeometry args={[16, 6.2]} />
        <meshStandardMaterial map={plasterTexture} roughness={0.92} />
      </mesh>

      {/* Architectural Baseboard Trim */}
      <mesh position={[0, 0.11, -3.6]}>
        <boxGeometry args={[16, 0.22, 0.08]} />
        <meshStandardMaterial color="#e5ddd1" roughness={0.8} />
      </mesh>

      {/* Left & Right Enclosing Wing Walls */}
      <mesh position={[-7.5, 2.8, 1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[12, 6.2]} />
        <meshStandardMaterial map={plasterTexture} roughness={0.94} />
      </mesh>
      <mesh position={[7.5, 2.8, 1]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[12, 6.2]} />
        <meshStandardMaterial map={plasterTexture} roughness={0.94} />
      </mesh>

      {/* Ceiling & Recessed Skylight */}
      <group position={[0, 5.5, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[16, 14]} />
          <meshStandardMaterial color="#f5f1ea" roughness={0.95} />
        </mesh>
        {/* Skylight Light Well */}
        <mesh position={[0, -0.02, -0.8]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.4, 3.2]} />
          <meshBasicMaterial color="#fffdf7" />
        </mesh>
        {/* Architectural Skylight Frame Beams */}
        <mesh position={[0, -0.06, -0.8]}>
          <boxGeometry args={[7.6, 0.12, 0.12]} />
          <meshStandardMaterial color="#e8e1d6" roughness={0.85} />
        </mesh>
        <mesh position={[-2.4, -0.06, -0.8]}>
          <boxGeometry args={[0.1, 0.12, 3.3]} />
          <meshStandardMaterial color="#e8e1d6" roughness={0.85} />
        </mesh>
        <mesh position={[2.4, -0.06, -0.8]}>
          <boxGeometry args={[0.1, 0.12, 3.3]} />
          <meshStandardMaterial color="#e8e1d6" roughness={0.85} />
        </mesh>
      </group>

      {/* Minimalist Oak & Dark Steel Museum Viewing Bench */}
      <group position={[0, 0, 0.85]}>
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.35, 0.09, 0.68]} />
          <meshStandardMaterial
            map={oakTexture}
            roughness={0.5}
            metalness={0.05}
          />
        </mesh>
        <mesh position={[-0.92, 0.21, 0]} castShadow>
          <boxGeometry args={[0.08, 0.42, 0.54]} />
          <meshStandardMaterial color="#2a2623" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0.92, 0.21, 0]} castShadow>
          <boxGeometry args={[0.08, 0.42, 0.54]} />
          <meshStandardMaterial color="#2a2623" roughness={0.5} metalness={0.4} />
        </mesh>
      </group>

      {/* Wall-Mounted Framed Paintings */}
      {artworks.map((artwork, index) => (
        <FramedPainting3D
          key={artwork.id}
          artwork={artwork}
          position={artworkPositions[index]}
          isSelected={artwork.id === selectedArtworkId}
          onSelect={onSelectArtwork}
        />
      ))}

      {/* Smooth Damped Walk / Orbit Camera Rig */}
      <CameraRig
        activeRoomId={room.id}
        cameraMode={cameraMode}
        selectedIndex={selectedIndex}
        artworkCount={artworks.length}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
