'use client';

import { useEffect, useState } from 'react';

type MousePosition = {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
};

export function useMousePosition() {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  useEffect(() => {
    let frameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(() => {
        const normalizedX = (e.clientX / window.innerWidth) - 0.5;
        const normalizedY = (e.clientY / window.innerHeight) - 0.5;
        setPosition({
          x: e.clientX,
          y: e.clientY,
          normalizedX,
          normalizedY,
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return position;
}