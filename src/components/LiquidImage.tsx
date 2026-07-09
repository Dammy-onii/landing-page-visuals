import { useRef, useState, useId, useEffect, useCallback } from 'react';

interface LiquidImageProps {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Radius of the distortion area in px around the cursor (default 60) */
  radius?: number;
  /** Peak displacement strength in px (default 18) */
  intensity?: number;
}

/**
 * An image that ripples with a liquid wave distortion in a ~120px circle
 * wherever the cursor hovers — powered by a canvas-driven SVG displacement map.
 */
export default function LiquidImage({
  src,
  alt = '',
  className = '',
  style,
  radius = 260,
  intensity = 32,
}: LiquidImageProps) {
  const uid = useId().replace(/[^a-z0-9]/gi, '');
  const filterId = `lq-${uid}`;
  const feImageId = `li-${uid}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(false);

  // Track cursor in image-space pixels
  const cursor = useRef({ x: 0, y: 0 });
  // Animated strength 0→1 (enters) / 1→0 (leaves)
  const strength = useRef(0);
  const targetStrength = useRef(0);
  // Time accumulator for animating the wave pattern
  const time = useRef(0);
  // Seed offsets so the wave feels organic
  const seedX = useRef(Math.random() * 100);
  const seedY = useRef(Math.random() * 100);

  // ── Draw the displacement map onto the canvas every frame ────────────────
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const W = container.offsetWidth;
    const H = container.offsetHeight;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x: cx, y: cy } = cursor.current;
    const s = strength.current;

    // Clear to neutral grey (128,128) = zero displacement
    ctx.fillStyle = 'rgb(128,128,128)';
    ctx.fillRect(0, 0, W, H);

    if (s < 0.001) return; // nothing to draw

    const t = time.current;

    // Paint a circular patch of animated noise centered at the cursor.
    // We sample a 2D sine-wave grid — fast, no extra libraries needed.
    const imageData = ctx.getImageData(0, 0, W, H);
    const data = imageData.data;
    const r2 = radius * radius;

    const freqX = 0.045;
    const freqY = 0.045;

    for (let py = Math.max(0, cy - radius) | 0; py < Math.min(H, cy + radius); py++) {
      for (let px = Math.max(0, cx - radius) | 0; px < Math.min(W, cx + radius); px++) {
        const dx = px - cx;
        const dy = py - cy;
        const dist2 = dx * dx + dy * dy;
        if (dist2 > r2) continue;

        // Smooth radial falloff (cosine)
        const dist = Math.sqrt(dist2);
        const falloff = (1 - dist / radius) ** 1.6; // sharper edge

        // Two-octave sine wave displaced by time
        const wx =
          Math.sin(px * freqX + t * 1.2 + seedX.current) * 0.6 +
          Math.sin(px * freqX * 2.1 + py * freqY * 0.7 + t * 2.3) * 0.4;
        const wy =
          Math.sin(py * freqY + t * 1.0 + seedY.current) * 0.6 +
          Math.sin(py * freqY * 1.9 + px * freqX * 0.5 + t * 1.7) * 0.4;

        // Map [-1,1] → [0,255], with 128 = zero displacement
        const rv = Math.round(128 + wx * falloff * s * 127);
        const gv = Math.round(128 + wy * falloff * s * 127);

        const idx = (py * W + px) * 4;
        data[idx] = rv;
        data[idx + 1] = gv;
        data[idx + 2] = 0;
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);

    // Update the feImage href to point at the freshly drawn canvas
    const feImg = document.getElementById(feImageId) as SVGFEImageElement | null;
    if (feImg) {
      feImg.setAttribute('href', canvas.toDataURL());
    }
  }, [radius, feImageId]);

  // ── Animation loop ────────────────────────────────────────────────────────
  const loop = useCallback(() => {
    // Lerp strength toward target
    const diff = targetStrength.current - strength.current;
    if (Math.abs(diff) > 0.0005) {
      strength.current += diff * 0.1; // ~10% per frame = smooth ~20-frame transition
    } else {
      strength.current = targetStrength.current;
    }

    time.current += 0.022;
    draw();

    // Keep running if active or still fading out
    if (strength.current > 0.001 || targetStrength.current > 0) {
      rafRef.current = requestAnimationFrame(loop);
    } else {
      rafRef.current = null;
    }
  }, [draw]);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(loop);
  }, [loop]);

  // ── Mouse handlers ────────────────────────────────────────────────────────
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    cursor.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) cursor.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    targetStrength.current = 1;
    setActive(true);
    startLoop();
  };

  const handleMouseLeave = () => {
    targetStrength.current = 0;
    startLoop(); // keep going so fade-out plays
    // We'll setActive(false) once strength reaches 0
    // (loop stops itself, no extra cleanup needed)
    setActive(false);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Skeleton shimmer while loading */}
      {!loaded && <div className="absolute inset-0 z-10 skeleton-shimmer" />}

      {/* Hidden canvas — we draw the displacement map here each frame */}
      <canvas
        ref={canvasRef}
        style={{ display: 'none' }}
        aria-hidden="true"
      />

      {/* SVG filter using the canvas as its displacement source */}
      <svg
        style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
        aria-hidden="true"
      >
        <defs>
          <filter
            id={filterId}
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
            primitiveUnits="userSpaceOnUse"
          >
            {/* The feImage is updated each rAF with the canvas data URI */}
            <feImage
              id={feImageId}
              result="dispMap"
              preserveAspectRatio="none"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="dispMap"
              xChannelSelector="R"
              yChannelSelector="G"
              scale={intensity}
            />
          </filter>
        </defs>
      </svg>

      {/* The image itself */}
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover block"
        style={{
          filter: `url(#${filterId})`,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease',
          willChange: 'filter',
          // slight scale-up to hide displacement-map edge clipping
          transform: 'scale(1.04)',
          transformOrigin: 'center',
        }}
        loading="lazy"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
