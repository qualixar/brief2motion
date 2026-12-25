'use client';
import { useEffect, useRef, useState } from 'react';
import { createShaderBg, type SHADER_PRESETS } from '@/lib/motion/shader-bg';

export type ShaderPresetId = keyof typeof SHADER_PRESETS;

export function ShaderBackdrop({
  preset = 'aurora',
  colors,
  speed,
  poster = '/shader-fallback.webp',
}: {
  preset?: ShaderPresetId;
  colors?: string[];
  speed?: number;
  poster?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const bg = createShaderBg(el, { preset, colors, speed });
    if (bg) setLive(true);
    return () => bg?.destroy();
  }, [preset, colors, speed]);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <canvas
        ref={canvasRef}
        data-webgl
        className={`h-full w-full transition-opacity duration-500 ${live ? 'opacity-100' : 'opacity-0'}`}
      />
      <img
        data-fallback
        src={poster}
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${live ? 'opacity-0' : 'opacity-100'}`}
      />
    </div>
  );
}
