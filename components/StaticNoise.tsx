import React, { useRef, useEffect } from 'react';

const StaticNoise: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    
    // Low resolution for performance and "chunky" retro static look
    const w = 200; 
    const h = 200;
    canvas.width = w;
    canvas.height = h;

    const resize = () => {
        // We rely on CSS stretching, so we don't need to resize the internal canvas resolution
    };

    const drawNoise = () => {
      const idata = ctx.createImageData(w, h);
      const buffer32 = new Uint32Array(idata.data.buffer);
      const len = buffer32.length;

      for (let i = 0; i < len; i++) {
        if (Math.random() < 0.5) {
            // White noise
            buffer32[i] = 0xffffffff; 
        } else {
             // Transparent/Black noise
            buffer32[i] = 0xff000000;
        }
      }

      ctx.putImageData(idata, 0, 0);
      
      if (active) {
          // Throttle frame rate slightly for that "TV" feel rather than smooth 60fps
          setTimeout(() => {
            animationFrameId = requestAnimationFrame(drawNoise);
          }, 50);
      }
    };

    if (active) {
        drawNoise();
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [active]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full opacity-10 pointer-events-none mix-blend-overlay"
      style={{ imageRendering: 'pixelated' }}
    />
  );
};

export default StaticNoise;