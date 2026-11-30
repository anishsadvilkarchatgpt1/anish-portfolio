'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';

type MousePosition = {
  x: number;
  y: number;
  normalizedX: number;
  normalizedY: number;
};

type CursorContextType = {
  position: MousePosition;
  isReducedMotion: boolean;
  hoveredSide: 'left' | 'right' | null;
  setHoveredSide: (side: 'left' | 'right' | null) => void;
};

const CursorContext = createContext<CursorContextType | null>(null);

export function useCursor() {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error('useCursor must be used within CursorProvider');
  }
  return context;
}

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [position, setPosition] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });

  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setIsReducedMotion(mediaQuery.matches);

    const handleMouseMove = (e: MouseEvent) => {
      const normalizedX = (e.clientX / window.innerWidth) - 0.5;
      const normalizedY = (e.clientY / window.innerHeight) - 0.5;

      // Throttle updates to 30fps for performance
      setPosition(prev => {
        const shouldUpdate =
          Math.abs(normalizedX - prev.normalizedX) > 0.01 ||
          Math.abs(normalizedY - prev.normalizedY) > 0.01;
        return shouldUpdate
          ? { x: e.clientX, y: e.clientY, normalizedX, normalizedY }
          : prev;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const setHover = useCallback((side: 'left' | 'right' | null) => {
    setHoveredSide(side);
  }, []);

  return (
    <CursorContext.Provider
      value={{ position, isReducedMotion, hoveredSide, setHoveredSide }}
    >
      {children}
    </CursorContext.Provider>
  );
}