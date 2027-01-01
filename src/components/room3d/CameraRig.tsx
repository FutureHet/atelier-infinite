import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { RoomId } from '../../data/galleryData';
import type { CameraMode } from '../../store/useGalleryStore';

interface CameraRigProps {
  activeRoomId: RoomId;
  cameraMode: CameraMode;
  selectedIndex: number;
  artworkCount: number;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}

export function CameraRig({
  activeRoomId,
  cameraMode,
  selectedIndex,
  artworkCount,
  pointerRef,
  reducedMotion,
}: CameraRigProps) {
  const { camera } = useThree();
  const lookAtTarget = useRef(new THREE.Vector3(0, 1.85, -3.5));
  const transitionProgress = useRef(1);

  // Trigger a smooth architectural glide-in whenever the user changes rooms
  useEffect(() => {
    transitionProgress.current = 0;
    camera.position.set(0, 1.9, 6.8);
  }, [activeRoomId, camera]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (transitionProgress.current < 1) {
      transitionProgress.current = Math.min(1, transitionProgress.current + dt * 1.8);
    }

    // Gentle horizontal bias toward the selected painting
    const selectedBiasX =
      artworkCount > 1
        ? ((selectedIndex / (artworkCount - 1)) - 0.5) * 1.5
        : 0;

    let targetX = selectedBiasX * 0.55;
    let targetY = 1.88;
    let targetZ = 5.35;

    if (!reducedMotion) {
      if (cameraMode === 'orbit') {
        const t = state.clock.getElapsedTime();
        targetX = Math.sin(t * 0.34) * 2.15;
        targetY = 1.88 + Math.cos(t * 0.24) * 0.14;
        targetZ = 5.3 + Math.cos(t * 0.34) * 0.45;
      } else {
        // Walk mode: smooth mouse/touch parallax
        targetX += pointerRef.current.x * 1.35;
        targetY += -pointerRef.current.y * 0.32;
        targetZ = 5.25 + Math.abs(pointerRef.current.x) * 0.2;
      }
    }

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, dt * 3.2);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, dt * 3.2);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, dt * 3.2);

    const desiredLookX =
      cameraMode === 'orbit'
        ? Math.sin(state.clock.getElapsedTime() * 0.34) * 0.7
        : selectedBiasX * 0.7 + pointerRef.current.x * 0.55;
    const desiredLookY = 1.82 - pointerRef.current.y * 0.18;

    lookAtTarget.current.x = THREE.MathUtils.lerp(
      lookAtTarget.current.x,
      desiredLookX,
      dt * 4,
    );
    lookAtTarget.current.y = THREE.MathUtils.lerp(
      lookAtTarget.current.y,
      desiredLookY,
      dt * 4,
    );
    lookAtTarget.current.z = -3.4;

    camera.lookAt(lookAtTarget.current);
  });

  return null;
}
