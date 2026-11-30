'use client';

import { useEffect, useRef, useState } from 'react';
import { useCursor } from '@/app/tracking/cursor-context';

type FaceRotation = {
  headRotation: [number, number, number];
  eyeRotation: [number, number, number];
};

type FaceTrackingOptions = {
  maxHeadTilt?: number;
  maxEyeMovement?: number;
  smoothness?: number;
  hoverIntensity?: number;
};

export function useFaceTracking(options: FaceTrackingOptions = {}) {
  const {
    maxHeadTilt = 0.3,
    maxEyeMovement = 0.15,
    smoothness = 0.1,
    hoverIntensity = 0.4,
  } = options;

  const { position, hoveredSide, isReducedMotion } = useCursor();
  const [rotation, setRotation] = useState<FaceRotation>({
    headRotation: [0, 0, 0],
    eyeRotation: [0, 0, 0],
  });

  const prevRotation = useRef<FaceRotation>({
    headRotation: [0, 0, 0],
    eyeRotation: [0, 0, 0],
  });

  useEffect(() => {
    if (isReducedMotion) {
      setRotation({
        headRotation: [0, 0, 0],
        eyeRotation: [0, 0, 0],
      });
      return;
    }

    // Calculate target rotations based on mouse position
    let targetHeadX = position.normalizedY * maxHeadTilt;
    let targetHeadY = position.normalizedX * maxHeadTilt * 0.7;

    let targetEyeX = position.normalizedY * maxEyeMovement;
    let targetEyeY = position.normalizedX * maxEyeMovement;

    // Apply hover effect - head turns toward side
    if (hoveredSide === 'left') {
      targetHeadY -= hoverIntensity;
      targetEyeY -= hoverIntensity * 0.5;
    } else if (hoveredSide === 'right') {
      targetHeadY += hoverIntensity;
      targetEyeY += hoverIntensity * 0.5;
    }

    setRotation(prev => {
      // Apply smooth damping
      const smoothedHeadX = prev.headRotation[0] + (targetHeadX - prev.headRotation[0]) * smoothness;
      const smoothedHeadY = prev.headRotation[1] + (targetHeadY - prev.headRotation[1]) * smoothness;
      const smoothedHeadZ = prev.headRotation[2] * 0.5 + (targetHeadX * 0.4 - prev.headRotation[2] * 0.5) * smoothness;

      const smoothedEyeX = prev.eyeRotation[0] + (targetEyeX - prev.eyeRotation[0]) * smoothness;
      const smoothedEyeY = prev.eyeRotation[1] + (targetEyeY - prev.eyeRotation[1]) * smoothness;
      const smoothedEyeZ = 0;

      return {
        headRotation: [smoothedHeadX, smoothedHeadY, smoothedHeadZ],
        eyeRotation: [smoothedEyeX, smoothedEyeY, smoothedEyeZ],
      };
    });
  }, [position, hoveredSide, isReducedMotion]);

  return rotation;
}