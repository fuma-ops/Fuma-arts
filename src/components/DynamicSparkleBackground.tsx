import React, { useEffect, useRef } from 'react';

interface Particle3D {
  x: number;
  y: number;
  z: number;
  size: number;
  vx: number;
  vy: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  vRotX: number;
  vRotY: number;
  vRotZ: number;
  color: string;
  glowColor: string;
  twinklePhase: number;
  twinkleSpeed: number;
  shapeType: 'diamond' | 'star4' | 'cross';
}

export const DynamicSparkleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Only shades of vibrant, luminous pink
    const pinkShades = [
      { fill: '#ED1C80', glow: 'rgba(237, 28, 128, 0.85)' }, // Fuma Primary Pink
      { fill: '#FF1493', glow: 'rgba(255, 20, 147, 0.9)' },  // Deep Pink
      { fill: '#FF4081', glow: 'rgba(255, 64, 129, 0.8)' },  // Bright Rose Pink
      { fill: '#FF69B4', glow: 'rgba(255, 105, 180, 0.75)' }, // Hot Pink
      { fill: '#FFA3D0', glow: 'rgba(255, 163, 208, 0.8)' }  // Pastel Glow
    ];

    // Create 45 small 3D particles across depth planes
    const particles: Particle3D[] = Array.from({ length: 48 }).map(() => {
      const shade = pinkShades[Math.floor(Math.random() * pinkShades.length)];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 300 - 150, // -150 (close) to +150 (far)
        size: Math.random() * 5 + 6,   // small size: 6px to 11px
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.6 + 0.3), // gentle upward float
        rotX: Math.random() * Math.PI * 2,
        rotY: Math.random() * Math.PI * 2,
        rotZ: Math.random() * Math.PI * 2,
        vRotX: (Math.random() - 0.5) * 0.04,
        vRotY: (Math.random() - 0.5) * 0.05,
        vRotZ: (Math.random() - 0.5) * 0.03,
        color: shade.fill,
        glowColor: shade.glow,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.05 + 0.02,
        shapeType: Math.random() > 0.4 ? 'star4' : 'diamond'
      };
    });

    const fov = 350;

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw each particle with 3D projection
      particles.forEach((p) => {
        // Move particle
        p.x += p.vx;
        p.y += p.vy;
        p.rotX += p.vRotX;
        p.rotY += p.vRotY;
        p.rotZ += p.vRotZ;
        p.twinklePhase += p.twinkleSpeed;

        // Wrap around edges
        if (p.y < -30) {
          p.y = height + 30;
          p.x = Math.random() * width;
        }
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;

        // 3D Perspective calculation
        const scale = fov / (fov + p.z);
        const screenX = p.x;
        const screenY = p.y;
        const renderSize = p.size * scale;

        // Twinkle factor (pulsing glow)
        const twinkle = (Math.sin(p.twinklePhase) + 1) * 0.3 + 0.4; // 0.4 to 1.0

        ctx.save();
        ctx.translate(screenX, screenY);

        // 3D perspective simulated through scaling on axes
        const cosY = Math.cos(p.rotY);
        const cosX = Math.cos(p.rotX);
        ctx.scale(cosY || 0.1, cosX || 0.1);
        ctx.rotate(p.rotZ);

        ctx.fillStyle = p.color;
        ctx.shadowColor = p.glowColor;
        ctx.shadowBlur = 8 * scale;
        ctx.globalAlpha = twinkle * Math.min(1, Math.max(0.3, scale));

        if (p.shapeType === 'star4') {
          // Sharp 4-point sparkle star
          const s = renderSize;
          const inner = s * 0.22;
          ctx.beginPath();
          ctx.moveTo(0, -s);
          ctx.quadraticCurveTo(0, -inner, inner, -inner);
          ctx.lineTo(inner, -inner);
          ctx.quadraticCurveTo(inner, 0, s, 0);
          ctx.quadraticCurveTo(inner, 0, inner, inner);
          ctx.lineTo(inner, inner);
          ctx.quadraticCurveTo(0, inner, 0, s);
          ctx.quadraticCurveTo(0, inner, -inner, inner);
          ctx.lineTo(-inner, inner);
          ctx.quadraticCurveTo(-inner, 0, -s, 0);
          ctx.quadraticCurveTo(-inner, 0, -inner, -inner);
          ctx.lineTo(-inner, -inner);
          ctx.quadraticCurveTo(0, -inner, 0, -s);
          ctx.closePath();
          ctx.fill();

          // Bright center core for 3D glint
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(0, 0, inner * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // 3D Faceted Diamond
          const w = renderSize * 0.7;
          const h = renderSize * 1.1;

          // Facet 1: Top Right (Lighter pink)
          ctx.beginPath();
          ctx.moveTo(0, -h);
          ctx.lineTo(w, 0);
          ctx.lineTo(0, h);
          ctx.lineTo(-w, 0);
          ctx.closePath();
          ctx.fill();

          // Highlight facet
          ctx.fillStyle = '#FFE6F2';
          ctx.beginPath();
          ctx.moveTo(0, -h);
          ctx.lineTo(w * 0.5, 0);
          ctx.lineTo(0, 0);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{ display: 'block' }}
      aria-hidden="true"
    />
  );
};
