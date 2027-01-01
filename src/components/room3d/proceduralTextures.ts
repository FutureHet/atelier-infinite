import * as THREE from 'three';

/**
 * Generates a warm architectural oak plank texture on an offscreen canvas.
 */
export function createOakFloorTexture(baseHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const plankCount = 12;
    const plankHeight = canvas.height / plankCount;

    for (let i = 0; i < plankCount; i++) {
      const y = i * plankHeight;
      const shade = (i % 3 === 0 ? 1 : i % 3 === 1 ? -1 : 0) * 6;
      ctx.fillStyle =
        shade > 0
          ? 'rgba(255, 248, 236, 0.08)'
          : shade < 0
            ? 'rgba(84, 58, 34, 0.08)'
            : 'rgba(180, 140, 95, 0.04)';
      ctx.fillRect(0, y, canvas.width, plankHeight);

      // Subtle wood grain fibers
      ctx.strokeStyle = 'rgba(105, 76, 48, 0.09)';
      ctx.lineWidth = 1.2;
      for (let g = 0; g < 6; g++) {
        const gy = y + ((g + 0.5) / 6) * plankHeight;
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(
          canvas.width * 0.33,
          gy + ((i + g) % 2 === 0 ? 3 : -3),
          canvas.width * 0.66,
          gy + ((i + g) % 2 === 0 ? -3 : 3),
          canvas.width,
          gy,
        );
        ctx.stroke();
      }

      // Horizontal plank seam
      ctx.strokeStyle = 'rgba(72, 52, 34, 0.22)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();

      // Staggered vertical plank joint
      const jointX = ((i * 293 + 140) % (canvas.width - 120)) + 60;
      ctx.beginPath();
      ctx.moveTo(jointX, y);
      ctx.lineTo(jointX, y + plankHeight);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3.5, 3.5);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Generates a subtle architectural lime-plaster texture for museum walls.
 */
export function createPlasterTexture(baseHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle mineral mottling
    for (let i = 0; i < 650; i++) {
      const x = (i * 73) % 512;
      const y = (i * 137) % 512;
      const r = 6 + (i % 18);
      ctx.fillStyle =
        i % 2 === 0 ? 'rgba(255, 255, 255, 0.045)' : 'rgba(130, 118, 104, 0.03)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1.5);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Loads an artwork image (SVG, JPG, PNG, WebP) onto an offscreen canvas
 * so it renders crisply in WebGL across all browsers.
 */
export function loadArtworkCanvasTexture(
  src: string,
  fallbackColors: [string, string, string],
): Promise<THREE.CanvasTexture> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 768;
    const ctx = canvas.getContext('2d');

    const drawFallback = () => {
      if (ctx) {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, fallbackColors[0]);
        grad.addColorStop(0.55, fallbackColors[1]);
        grad.addColorStop(1, fallbackColors[2]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      resolve(tex);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (ctx) {
        canvas.width = Math.min(1200, Math.max(768, img.naturalWidth || 1024));
        canvas.height = Math.min(1200, Math.max(576, img.naturalHeight || 768));
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      }
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      resolve(tex);
    };
    img.onerror = drawFallback;
    img.src = src;
  });
}
