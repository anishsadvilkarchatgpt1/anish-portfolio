'use client';

import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import { Environment, ContactShadows, useGLTF } from '@react-three/drei';
import { Suspense, useRef, useMemo, useEffect } from 'react';
import { useFaceTracking } from '@/components/animations/use-face-tracking';
import * as THREE from 'three';
import { GLTFLoader } from 'three-stdlib';

// ============================================
// CHARACTER DESIGN CONSTANTS (Memoji-style)
// ============================================
const SKIN_TONE = 0xD4A574;        // Medium-brown
const SKIN_ROUGHNESS = 0.45;
const SKIN_METALNESS = 0.05;
const BEARD_COLOR = 0x1A1A1A;    // True black for beard
const SUIT_COLOR = 0x0A0A0F;     // Near-black
const SUIT_ROUGHNESS = 0.35;
const SUIT_METALNESS = 0.15;
const SHIRT_COLOR = 0xFFFFFF;    // White
const EYE_WHITE_COLOR = 0xF5F0E8;
const IRIS_COLOR = 0x2D3A4A;     // Dark brown
const PUPIL_COLOR = 0x050505;
const SUNGLASS_FRAME_COLOR = 0x0A0A0F; // Black frames
const SUNGLASS_LENS_COLOR = 0x000000;  // Black lenses
const SUNGLASS_LENS_OPACITY = 0.35;    // Slightly reflective, eyes visible

// ============================================
// HELPER: Create rounded box geometry (for Memoji-style parts)
// ============================================
function createRoundedBox(width: number, height: number, depth: number, radius: number, segments = 8) {
  const shape = new THREE.Shape();
  const r = radius;
  const w = width / 2;
  const h = height / 2;

  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);

  const extrudeSettings = {
    depth: depth,
    bevelEnabled: true,
    bevelSegments: segments,
    bevelSize: radius,
    bevelThickness: radius,
  };

  return new THREE.ExtrudeGeometry(shape, extrudeSettings);
}

// Pre-create rounded box geometries for reuse
const roundedBoxGeometries = {
  headMain: createRoundedBox(0.9, 0.95, 0.85, 0.12, 12),
  headChin: createRoundedBox(0.6, 0.35, 0.45, 0.08, 8),
  eyebrow: createRoundedBox(0.09, 0.018, 0.02, 0.009, 4),
  noseBridge: createRoundedBox(0.035, 0.08, 0.04, 0.015, 6),
  beardChin: createRoundedBox(0.22, 0.14, 0.12, 0.06, 8),
  beardJaw: createRoundedBox(0.04, 0.16, 0.08, 0.02, 6),
  moustache: createRoundedBox(0.24, 0.035, 0.04, 0.015, 8),
  moustacheEnd: createRoundedBox(0.03, 0.025, 0.04, 0.012, 6),
  sideburn: createRoundedBox(0.035, 0.22, 0.06, 0.015, 6),
  sunglassFrame: createRoundedBox(0.135, 0.075, 0.018, 0.015, 8),
  sunglassBridge: createRoundedBox(0.03, 0.018, 0.02, 0.008, 6),
  sunglassTopBar: createRoundedBox(0.3, 0.012, 0.015, 0.006, 6),
  sunglassLens: createRoundedBox(0.115, 0.058, 0.01, 0.01, 8),
  sunglassTemple: createRoundedBox(0.014, 0.16, 0.014, 0.007, 6),
  sunglassHighlight: createRoundedBox(0.08, 0.015, 0.005, 0.005, 4),
  ear: createRoundedBox(0.045, 0.18, 0.08, 0.02, 8),
  earInner: createRoundedBox(0.02, 0.12, 0.04, 0.01, 6),
  shirtPlacket: createRoundedBox(0.12, 0.35, 0.015, 0.005, 4),
  lapel: createRoundedBox(0.12, 0.32, 0.025, 0.01, 4),
  tieKnot: createRoundedBox(0.035, 0.035, 0.02, 0.008, 4),
  tieBlade: createRoundedBox(0.045, 0.22, 0.015, 0.005, 4),
  eyelidCrease: createRoundedBox(0.038, 0.003, 0.01, 0.0015, 4),
};

// ============================================
// PROCEDURAL AVATAR (Replaceable with GLB)
// ============================================
function ProceduralAvatar({
  headRef,
  leftEyeRef,
  rightEyeRef,
  leftEyelidRef,
  rightEyelidRef,
  leftPupilRef,
  rightPupilRef,
  sunglassesRef,
  neckRef,
  torsoRef
}: {
  headRef: React.RefObject<THREE.Group | null>;
  leftEyeRef: React.RefObject<THREE.Group | null>;
  rightEyeRef: React.RefObject<THREE.Group | null>;
  leftEyelidRef: React.RefObject<THREE.Mesh | null>;
  rightEyelidRef: React.RefObject<THREE.Mesh | null>;
  leftPupilRef: React.RefObject<THREE.Mesh | null>;
  rightPupilRef: React.RefObject<THREE.Mesh | null>;
  sunglassesRef: React.RefObject<THREE.Group | null>;
  neckRef: React.RefObject<THREE.Group | null>;
  torsoRef: React.RefObject<THREE.Group | null>;
}) {
  const skinMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: SKIN_TONE,
    roughness: SKIN_ROUGHNESS,
    metalness: SKIN_METALNESS,
  }), []);

  const beardMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: BEARD_COLOR,
    roughness: 0.6,
    metalness: 0.02,
  }), []);

  const suitMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: SUIT_COLOR,
    roughness: SUIT_ROUGHNESS,
    metalness: SUIT_METALNESS,
  }), []);

  const shirtMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: SHIRT_COLOR,
    roughness: 0.15,
    metalness: 0.0,
  }), []);

  const eyeWhiteMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: EYE_WHITE_COLOR,
    roughness: 0.1,
    metalness: 0.0,
  }), []);

  const irisMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: IRIS_COLOR,
    roughness: 0.15,
    metalness: 0.1,
  }), []);

  const pupilMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: PUPIL_COLOR,
    roughness: 0.05,
    metalness: 0.95,
  }), []);

  const sunglassFrameMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: SUNGLASS_FRAME_COLOR,
    roughness: 0.1,
    metalness: 0.4,
  }), []);

  const sunglassLensMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: SUNGLASS_LENS_COLOR,
    roughness: 0.0,
    metalness: 0.95,
    transmission: 0.4,
    opacity: SUNGLASS_LENS_OPACITY,
    transparent: true,
    thickness: 0.02,
    ior: 1.5,
    envMapIntensity: 2.0,
    clearcoat: 1.0,
    clearcoatRoughness: 0.0,
  }), []);

  return (
    <group ref={torsoRef}>
      {/* ==================== TORSO / SUIT ==================== */}
      <group ref={neckRef} position={[0, -0.45, 0]}>
        {/* Shoulders - broad and structured */}
        <mesh castShadow receiveShadow position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.45, 0.42, 0.15, 16]} />
          <primitive object={suitMat} attach="material" />
        </mesh>

        {/* Suit jacket body - tapered */}
        <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.40, 0.33, 0.55, 16]} />
          <primitive object={suitMat} attach="material" />
        </mesh>

        {/* Suit jacket bottom flare */}
        <mesh castShadow receiveShadow position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.38, 0.36, 0.12, 16]} />
          <primitive object={suitMat} attach="material" />
        </mesh>

        {/* Lapels - proper notched lapels */}
        <group>
          {/* Left lapel */}
          <mesh position={[-0.18, 0.2, 0.18]} rotation={[0, 0, -0.25]} castShadow receiveShadow>
            <primitive object={roundedBoxGeometries.lapel} attach="geometry" />
            <primitive object={suitMat} attach="material" />
          </mesh>
          {/* Right lapel */}
          <mesh position={[0.18, 0.2, 0.18]} rotation={[0, 0, 0.25]} castShadow receiveShadow>
            <primitive object={roundedBoxGeometries.lapel} attach="geometry" />
            <primitive object={suitMat} attach="material" />
          </mesh>
        </group>

        {/* White shirt collar - proper collar shape */}
        <group>
          {/* Collar band */}
          <mesh position={[0, 0.3, 0.12]} castShadow receiveShadow>
            <torusGeometry args={[0.11, 0.018, 8, 16]} />
            <primitive object={shirtMat} attach="material" />
          </mesh>
          {/* Collar points - left */}
          <mesh position={[-0.09, 0.28, 0.15]} rotation={[0, 0, -0.3]} castShadow receiveShadow>
            <boxGeometry args={[0.06, 0.08, 0.015]} />
            <primitive object={shirtMat} attach="material" />
          </mesh>
          {/* Collar points - right */}
          <mesh position={[0.09, 0.28, 0.15]} rotation={[0, 0, 0.3]} castShadow receiveShadow>
            <boxGeometry args={[0.06, 0.08, 0.015]} />
            <primitive object={shirtMat} attach="material" />
          </mesh>
        </group>

        {/* Shirt front placket */}
        <mesh position={[0, 0.05, 0.21]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.shirtPlacket} attach="geometry" />
          <primitive object={shirtMat} attach="material" />
        </mesh>

        {/* Black tie */}
        <group>
          {/* Tie knot */}
          <mesh position={[0, 0.22, 0.22]} castShadow receiveShadow>
            <primitive object={roundedBoxGeometries.tieKnot} attach="geometry" />
            <primitive object={beardMat} attach="material" />
          </mesh>
          {/* Tie blade */}
          <mesh position={[0, 0.0, 0.215]} castShadow receiveShadow>
            <primitive object={roundedBoxGeometries.tieBlade} attach="geometry" />
            <primitive object={beardMat} attach="material" />
          </mesh>
          {/* Tie tip */}
          <mesh position={[0, -0.12, 0.215]} castShadow receiveShadow>
            <coneGeometry args={[0.045, 0.03, 8]} />
            <primitive object={beardMat} attach="material" />
          </mesh>
        </group>

        {/* NECK - proper cylinder */}
        <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.085, 0.095, 0.18, 16]} />
          <primitive object={skinMat} attach="material" />
        </mesh>

        {/* HEAD GROUP */}
        <group ref={headRef} position={[0, 0.55, 0]}>
          {/* ==================== HEAD BASE - Memoji proportions ==================== */}
          {/* Main head shape - slightly rounded cube/box for Memoji look */}
          <mesh castShadow receiveShadow position={[0, 0.02, 0]} scale={[1, 1.05, 1]}>
            <primitive object={roundedBoxGeometries.headMain} attach="geometry" />
            <primitive object={skinMat} attach="material" />
          </mesh>

          {/* Head top rounding */}
          <mesh castShadow receiveShadow position={[0, 0.45, 0]} scale={[0.9, 0.6, 0.9]}>
            <sphereGeometry args={[0.45, 32, 32]} />
            <primitive object={skinMat} attach="material" />
          </mesh>

          {/* Chin definition */}
          <mesh castShadow receiveShadow position={[0, -0.35, 0.15]} scale={[0.7, 0.4, 0.5]}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <primitive object={skinMat} attach="material" />
          </mesh>

          {/* ==================== EARS - Proper ear shape ==================== */}
          <group>
            {/* Left ear */}
            <group position={[-0.47, 0.02, -0.05]} rotation={[0, 0.3, 0]}>
              <mesh castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.ear} attach="geometry" />
                <primitive object={skinMat} attach="material" />
              </mesh>
              {/* Ear lobe */}
              <mesh castShadow receiveShadow position={[0, -0.09, 0]}>
                <sphereGeometry args={[0.03, 12, 12]} />
                <primitive object={skinMat} attach="material" />
              </mesh>
              {/* Ear inner ridge */}
              <mesh position={[0.015, 0, 0.01]} castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.earInner} attach="geometry" />
                <primitive object={new THREE.MeshStandardMaterial({ color: 0xC49068, roughness: 0.5, metalness: 0.0 })} attach="material" />
              </mesh>
            </group>

            {/* Right ear */}
            <group position={[0.47, 0.02, -0.05]} rotation={[0, -0.3, 0]}>
              <mesh castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.ear} attach="geometry" />
                <primitive object={skinMat} attach="material" />
              </mesh>
              <mesh castShadow receiveShadow position={[0, -0.09, 0]}>
                <sphereGeometry args={[0.03, 12, 12]} />
                <primitive object={skinMat} attach="material" />
              </mesh>
              <mesh position={[-0.015, 0, 0.01]} castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.earInner} attach="geometry" />
                <primitive object={new THREE.MeshStandardMaterial({ color: 0xC49068, roughness: 0.5, metalness: 0.0 })} attach="material" />
              </mesh>
            </group>
          </group>

          {/* ==================== EYEBROWS ==================== */}
          <group>
            {/* Left eyebrow - thick, groomed */}
            <mesh position={[-0.18, 0.22, 0.38]} rotation={[0, 0, -0.1]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.eyebrow} attach="geometry" />
              <primitive object={beardMat} attach="material" />
            </mesh>
            {/* Right eyebrow */}
            <mesh position={[0.18, 0.22, 0.38]} rotation={[0, 0, 0.1]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.eyebrow} attach="geometry" />
              <primitive object={beardMat} attach="material" />
            </mesh>
          </group>

          {/* ==================== NOSE - Defined, Memoji style ==================== */}
          <group position={[0, 0.02, 0.38]}>
            {/* Nose bridge */}
            <mesh castShadow receiveShadow position={[0, 0.06, 0]}>
              <primitive object={roundedBoxGeometries.noseBridge} attach="geometry" />
              <primitive object={skinMat} attach="material" />
            </mesh>
            {/* Nose tip */}
            <mesh castShadow receiveShadow position={[0, -0.02, 0.04]}>
              <sphereGeometry args={[0.04, 16, 16]} />
              <primitive object={skinMat} attach="material" />
            </mesh>
            {/* Nostrils - subtle */}
            <mesh position={[-0.02, -0.03, 0.05]} rotation={[0, 0, 0.3]} castShadow receiveShadow>
              <sphereGeometry args={[0.015, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <primitive object={new THREE.MeshStandardMaterial({ color: 0xC49068, roughness: 0.4, metalness: 0.0 })} attach="material" />
            </mesh>
            <mesh position={[0.02, -0.03, 0.05]} rotation={[0, 0, -0.3]} castShadow receiveShadow>
              <sphereGeometry args={[0.015, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <primitive object={new THREE.MeshStandardMaterial({ color: 0xC49068, roughness: 0.4, metalness: 0.0 })} attach="material" />
            </mesh>
          </group>

          {/* ==================== MOUTH ==================== */}
          <mesh position={[0, -0.18, 0.38]} castShadow receiveShadow>
            <torusGeometry args={[0.06, 0.005, 8, 16, Math.PI]} />
            <primitive object={new THREE.MeshStandardMaterial({ color: 0x8B6B4F, roughness: 0.5 })} attach="material" />
          </mesh>

          {/* ==================== BEARD & MOUSTACHE ==================== */}
          <group>
            {/* Full beard - chin strap style covering jawline */}
            <group>
              {/* Chin beard - fuller */}
              <mesh position={[0, -0.28, 0.2]} castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.beardChin} attach="geometry" />
                <primitive object={beardMat} attach="material" />
              </mesh>
              {/* Jawline beard - left */}
              <mesh position={[-0.25, -0.18, 0.05]} castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.beardJaw} attach="geometry" />
                <primitive object={beardMat} attach="material" />
              </mesh>
              {/* Jawline beard - right */}
              <mesh position={[0.25, -0.18, 0.05]} castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.beardJaw} attach="geometry" />
                <primitive object={beardMat} attach="material" />
              </mesh>
            </group>

            {/* Moustache - thick, well-groomed */}
            <mesh position={[0, -0.08, 0.4]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.moustache} attach="geometry" />
              <primitive object={beardMat} attach="material" />
            </mesh>
            {/* Moustache ends - curled slightly */}
            <mesh position={[-0.14, -0.08, 0.4]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.moustacheEnd} attach="geometry" />
              <primitive object={beardMat} attach="material" />
            </mesh>
            <mesh position={[0.14, -0.08, 0.4]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.moustacheEnd} attach="geometry" />
              <primitive object={beardMat} attach="material" />
            </mesh>

            {/* Sideburns - connecting to beard */}
            <mesh position={[-0.38, -0.02, 0.0]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.sideburn} attach="geometry" />
              <primitive object={beardMat} attach="material" />
            </mesh>
            <mesh position={[0.38, -0.02, 0.0]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.sideburn} attach="geometry" />
              <primitive object={beardMat} attach="material" />
            </mesh>
          </group>

          {/* ==================== EYES ==================== */}
          {/* LEFT EYE GROUP */}
          <group position={[-0.18, 0.08, 0.38]} ref={leftEyeRef}>
            {/* Eye white - slightly larger */}
            <mesh>
              <sphereGeometry args={[0.055, 0.05, 0.035, 24, 16]} />
              <primitive object={eyeWhiteMat} attach="material" />
            </mesh>
            {/* Iris */}
            <mesh position={[0, 0, 0.018]}>
              <circleGeometry args={[0.028, 24]} />
              <primitive object={irisMat} attach="material" />
            </mesh>
            {/* Pupil - separate ref for scaling */}
            <mesh ref={leftPupilRef} position={[0, 0, 0.022]} scale={[1, 1, 1]}>
              <circleGeometry args={[0.012, 16]} />
              <primitive object={pupilMat} attach="material" />
            </mesh>
            {/* Eyelid - scales vertically to blink */}
            <mesh ref={leftEyelidRef} position={[0, 0, 0.028]} scale={[1, 1, 1]}>
              <circleGeometry args={[0.035, 16]} />
              <primitive object={eyeWhiteMat} attach="material" />
            </mesh>
            {/* Upper eyelid crease */}
            <mesh position={[0, 0.025, 0.025]} castShadow receiveShadow>
              <torusGeometry args={[0.038, 0.003, 8, 16, Math.PI]} />
              <primitive object={new THREE.MeshStandardMaterial({ color: 0xC49068, roughness: 0.5, metalness: 0.0 })} attach="material" />
            </mesh>
          </group>

          {/* RIGHT EYE GROUP */}
          <group position={[0.18, 0.08, 0.38]} ref={rightEyeRef}>
            <mesh>
              <sphereGeometry args={[0.055, 0.05, 0.035, 24, 16]} />
              <primitive object={eyeWhiteMat} attach="material" />
            </mesh>
            <mesh position={[0, 0, 0.018]}>
              <circleGeometry args={[0.028, 24]} />
              <primitive object={irisMat} attach="material" />
            </mesh>
            <mesh ref={rightPupilRef} position={[0, 0, 0.022]} scale={[1, 1, 1]}>
              <circleGeometry args={[0.012, 16]} />
              <primitive object={pupilMat} attach="material" />
            </mesh>
            <mesh ref={rightEyelidRef} position={[0, 0, 0.028]} scale={[1, 1, 1]}>
              <circleGeometry args={[0.035, 16]} />
              <primitive object={eyeWhiteMat} attach="material" />
            </mesh>
            <mesh position={[0, 0.025, 0.025]} castShadow receiveShadow>
              <torusGeometry args={[0.038, 0.003, 8, 16, Math.PI]} />
              <primitive object={new THREE.MeshStandardMaterial({ color: 0xC49068, roughness: 0.5, metalness: 0.0 })} attach="material" />
            </mesh>
          </group>

          {/* ==================== SUNGLASSES - Large, Rectangular, Priority ==================== */}
          <group ref={sunglassesRef} position={[0, 0.08, 0.42]}>
            {/* Main frame - large rectangular shape */}
            <group>
              {/* Left lens frame - rectangular with rounded corners */}
              <mesh castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.sunglassFrame} attach="geometry" />
                <primitive object={sunglassFrameMat} attach="material" />
              </mesh>
              {/* Right lens frame */}
              <mesh position={[0.3, 0, 0]} castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.sunglassFrame} attach="geometry" />
                <primitive object={sunglassFrameMat} attach="material" />
              </mesh>
              {/* Bridge - connecting the two lenses */}
              <mesh position={[0.15, 0, 0.002]} castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.sunglassBridge} attach="geometry" />
                <primitive object={sunglassFrameMat} attach="material" />
              </mesh>
              {/* Top bar connecting frames */}
              <mesh position={[0.15, 0.045, 0]} castShadow receiveShadow>
                <primitive object={roundedBoxGeometries.sunglassTopBar} attach="geometry" />
                <primitive object={sunglassFrameMat} attach="material" />
              </mesh>
            </group>

            {/* Temple arms - extending back toward ears */}
            <mesh position={[-0.195, 0, -0.01]} rotation={[0, 0, -0.1]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.sunglassTemple} attach="geometry" />
              <primitive object={sunglassFrameMat} attach="material" />
            </mesh>
            <mesh position={[0.495, 0, -0.01]} rotation={[0, 0, 0.1]} castShadow receiveShadow>
              <primitive object={roundedBoxGeometries.sunglassTemple} attach="geometry" />
              <primitive object={sunglassFrameMat} attach="material" />
            </mesh>

            {/* LENSES - slightly reflective, eyes visible through */}
            <mesh position={[0, 0, 0.012]}>
              <primitive object={roundedBoxGeometries.sunglassLens} attach="geometry" />
              <primitive object={sunglassLensMat} attach="material" />
            </mesh>
            <mesh position={[0.3, 0, 0.012]}>
              <primitive object={roundedBoxGeometries.sunglassLens} attach="geometry" />
              <primitive object={sunglassLensMat} attach="material" />
            </mesh>

            {/* Subtle lens reflection highlights */}
            <mesh position={[0, 0.02, 0.013]}>
              <primitive object={roundedBoxGeometries.sunglassHighlight} attach="geometry" />
              <primitive object={new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.0, metalness: 0.0, transparent: true, opacity: 0.3 })} attach="material" />
            </mesh>
            <mesh position={[0.3, 0.02, 0.013]}>
              <primitive object={roundedBoxGeometries.sunglassHighlight} attach="geometry" />
              <primitive object={new THREE.MeshStandardMaterial({ color: 0xFFFFFF, roughness: 0.0, metalness: 0.0, transparent: true, opacity: 0.3 })} attach="material" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

// ============================================
// AVATAR CONTROLLER - Handles all animations
// ============================================
function AvatarController() {
  const headRef = useRef<THREE.Group | null>(null);
  const leftEyeRef = useRef<THREE.Group | null>(null);
  const rightEyeRef = useRef<THREE.Group | null>(null);
  const leftEyelidRef = useRef<THREE.Mesh | null>(null);
  const rightEyelidRef = useRef<THREE.Mesh | null>(null);
  const leftPupilRef = useRef<THREE.Mesh | null>(null);
  const rightPupilRef = useRef<THREE.Mesh | null>(null);
  const sunglassesRef = useRef<THREE.Group | null>(null);
  const neckRef = useRef<THREE.Group | null>(null);
  const torsoRef = useRef<THREE.Group | null>(null);

  const faceRotation = useFaceTracking({
    maxHeadTilt: 0.35,
    maxEyeMovement: 0.25,
    smoothness: 0.08,
    hoverIntensity: 0.4,
  });

  // Blinking state
  const blinkState = useRef({
    progress: 0,
    isBlinking: false,
    nextBlink: Math.random() * 3 + 2
  });

  // Breathing state
  const breathPhase = useRef(0);

  // Idle head drift
  const idlePhase = useRef({ x: Math.random() * Math.PI * 2, y: Math.random() * Math.PI * 2 });

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // 1. HEAD ROTATION (smooth follow)
    if (headRef.current) {
      const targetX = faceRotation.headRotation[0];
      const targetY = faceRotation.headRotation[1];
      const targetZ = faceRotation.headRotation[2];

      // Add subtle idle drift (very subtle)
      const idleX = Math.sin(time * 0.3 + idlePhase.current.x) * 0.015;
      const idleY = Math.sin(time * 0.25 + idlePhase.current.y) * 0.015;

      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetX + idleX, 0.08);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetY + idleY, 0.08);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetZ, 0.08);
    }

    // 2. EYE TRACKING (independent, lookAt style)
    const eyeTargetX = faceRotation.eyeRotation[1] * 1.5; // horizontal
    const eyeTargetY = -faceRotation.eyeRotation[0] * 1.5; // vertical (inverted)

    if (leftEyeRef.current) {
      leftEyeRef.current.rotation.y = THREE.MathUtils.lerp(leftEyeRef.current.rotation.y, eyeTargetX, 0.12);
      leftEyeRef.current.rotation.x = THREE.MathUtils.lerp(leftEyeRef.current.rotation.x, eyeTargetY, 0.12);
    }
    if (rightEyeRef.current) {
      rightEyeRef.current.rotation.y = THREE.MathUtils.lerp(rightEyeRef.current.rotation.y, eyeTargetX, 0.12);
      rightEyeRef.current.rotation.x = THREE.MathUtils.lerp(rightEyeRef.current.rotation.x, eyeTargetY, 0.12);
    }

    // 3. BLINKING (natural, random intervals) - scales eyelid vertically
    blinkState.current.nextBlink -= delta;

    if (!blinkState.current.isBlinking && blinkState.current.nextBlink <= 0) {
      blinkState.current.isBlinking = true;
      blinkState.current.progress = 0;
      blinkState.current.nextBlink = Math.random() * 4 + 2; // 2-6 seconds
    }

    if (blinkState.current.isBlinking) {
      blinkState.current.progress += delta * 8; // Fast blink
      const blinkCurve = Math.sin(blinkState.current.progress * Math.PI); // 0->1->0

      if (leftEyelidRef.current) leftEyelidRef.current.scale.y = 1 - blinkCurve * 0.95;
      if (rightEyelidRef.current) rightEyelidRef.current.scale.y = 1 - blinkCurve * 0.95;

      if (blinkState.current.progress >= 1) {
        blinkState.current.isBlinking = false;
        blinkState.current.progress = 0;
        if (leftEyelidRef.current) leftEyelidRef.current.scale.y = 1;
        if (rightEyelidRef.current) rightEyelidRef.current.scale.y = 1;
      }
    }

    // 4. BREATHING (subtle torso scale)
    breathPhase.current += delta * 0.4;
    const breathAmount = Math.sin(breathPhase.current) * 0.005; // 0.5% scale
    if (torsoRef.current) {
      torsoRef.current.scale.y = 1 + breathAmount;
      torsoRef.current.position.y = -breathAmount * 0.15; // Compensate
    }

    // 5. SUBTLE NECK FOLLOW (offset from head)
    if (neckRef.current && headRef.current) {
      neckRef.current.rotation.x = headRef.current.rotation.x * 0.3;
      neckRef.current.rotation.y = headRef.current.rotation.y * 0.2;
    }

    // 6. SUNGLASSES follow head (they're parented to head group, so this is automatic)
    // No extra work needed - they're in the head group hierarchy
  });

  return (
    <ProceduralAvatar
      headRef={headRef}
      leftEyeRef={leftEyeRef}
      rightEyeRef={rightEyeRef}
      leftEyelidRef={leftEyelidRef}
      rightEyelidRef={rightEyelidRef}
      leftPupilRef={leftPupilRef}
      rightPupilRef={rightPupilRef}
      sunglassesRef={sunglassesRef}
      neckRef={neckRef}
      torsoRef={torsoRef}
    />
  );
}

// ============================================
// GLB AVATAR LOADER (Future replacement)
// ============================================
function GLBAvatar() {
  // TODO: Replace with actual GLB when ready
  // const { nodes, animations } = useGLTF('/models/anish-avatar.glb');
  // return <primitive object={nodes.AvatarRoot} dispose={null} />;

  // Fallback to procedural for now
  return <AvatarController />;
}

// ============================================
// MAIN SCENE COMPONENT
// ============================================
export function PortraitScene() {
  const isReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  return (
    <Canvas
      shadows
      camera={{ position: [0, 0.05, 2.8], fov: 40 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      gl={{
        preserveDrawingBuffer: true,
        antialias: true,
        alpha: true,
      }}
    >
      <ambientLight intensity={0.7} />

      {/* Key light - rim/edge */}
      <directionalLight
        position={[3, 4, 3]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.1}
        shadow-camera-far={10}
        shadow-camera-left={-2}
        shadow-camera-right={2}
        shadow-camera-top={2}
        shadow-camera-bottom={-2}
      />

      {/* Fill light - warm from left */}
      <directionalLight
        position={[-2, 2, -1]}
        intensity={0.6}
        color="#ffecd2"
      />

      {/* Rim light for silhouette - cyan from engineering side */}
      <directionalLight
        position={[0, -3, -3]}
        intensity={0.4}
        color="#00f3ff"
      />

      {/* Additional rim from right for depth */}
      <directionalLight
        position={[-3, 1, 2]}
        intensity={0.3}
        color="#ffffff"
      />

      <Environment
        preset="studio"
        background={false}
      />

      <ContactShadows
        position={[0, -0.65, 0]}
        opacity={0.3}
        scale={2.5}
        blur={4}
      />

      {!isReducedMotion ? (
        <Suspense fallback={<AvatarLoading />}>
          <GLBAvatar />
        </Suspense>
      ) : (
        <AvatarStatic />
      )}
    </Canvas>
  );
}

// ============================================
// LOADING / STATIC FALLBACKS
// ============================================
function AvatarLoading() {
  return (
    <group>
      <mesh>
        <primitive object={roundedBoxGeometries.headMain} attach="geometry" />
        <meshStandardMaterial
          color={SKIN_TONE}
          roughness={0.5}
          metalness={0.05}
          wireframe
          attach="material"
        />
      </mesh>
    </group>
  );
}

function AvatarStatic() {
  return (
    <group position={[0, -0.05, 0]}>
      {/* Head */}
      <mesh castShadow receiveShadow position={[0, 0.02, 0]} scale={[1, 1.05, 1]}>
        <primitive object={roundedBoxGeometries.headMain} attach="geometry" />
        <meshStandardMaterial color={SKIN_TONE} roughness={0.45} metalness={0.05} attach="material" />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.45, 0]} scale={[0.9, 0.6, 0.9]}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshStandardMaterial color={SKIN_TONE} roughness={0.45} metalness={0.05} attach="material" />
      </mesh>

      {/* Ears */}
      <group position={[-0.47, 0.02, -0.05]} rotation={[0, 0.3, 0]}>
        <mesh castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.ear} attach="geometry" />
          <meshStandardMaterial color={SKIN_TONE} roughness={0.45} metalness={0.05} attach="material" />
        </mesh>
      </group>
      <group position={[0.47, 0.02, -0.05]} rotation={[0, -0.3, 0]}>
        <mesh castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.ear} attach="geometry" />
          <meshStandardMaterial color={SKIN_TONE} roughness={0.45} metalness={0.05} attach="material" />
        </mesh>
      </group>

      {/* Eyebrows */}
      <mesh position={[-0.18, 0.22, 0.38]} rotation={[0, 0, -0.1]} castShadow receiveShadow>
        <primitive object={roundedBoxGeometries.eyebrow} attach="geometry" />
        <meshStandardMaterial color={BEARD_COLOR} roughness={0.6} metalness={0.02} attach="material" />
      </mesh>
      <mesh position={[0.18, 0.22, 0.38]} rotation={[0, 0, 0.1]} castShadow receiveShadow>
        <primitive object={roundedBoxGeometries.eyebrow} attach="geometry" />
        <meshStandardMaterial color={BEARD_COLOR} roughness={0.6} metalness={0.02} attach="material" />
      </mesh>

      {/* Nose */}
      <group position={[0, 0.02, 0.38]}>
        <mesh castShadow receiveShadow position={[0, 0.06, 0]}>
          <primitive object={roundedBoxGeometries.noseBridge} attach="geometry" />
          <meshStandardMaterial color={SKIN_TONE} roughness={0.45} metalness={0.05} attach="material" />
        </mesh>
        <mesh castShadow receiveShadow position={[0, -0.02, 0.04]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color={SKIN_TONE} roughness={0.45} metalness={0.05} attach="material" />
        </mesh>
      </group>

      {/* Mouth */}
      <mesh position={[0, -0.18, 0.38]} castShadow receiveShadow>
        <torusGeometry args={[0.06, 0.005, 8, 16, Math.PI]} />
        <meshStandardMaterial color={0x8B6B4F} roughness={0.5} attach="material" />
      </mesh>

      {/* Beard */}
      <group>
        <mesh position={[0, -0.28, 0.2]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.beardChin} attach="geometry" />
          <meshStandardMaterial color={BEARD_COLOR} roughness={0.6} metalness={0.02} attach="material" />
        </mesh>
        <mesh position={[-0.25, -0.18, 0.05]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.beardJaw} attach="geometry" />
          <meshStandardMaterial color={BEARD_COLOR} roughness={0.6} metalness={0.02} attach="material" />
        </mesh>
        <mesh position={[0.25, -0.18, 0.05]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.beardJaw} attach="geometry" />
          <meshStandardMaterial color={BEARD_COLOR} roughness={0.6} metalness={0.02} attach="material" />
        </mesh>
        <mesh position={[0, -0.08, 0.4]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.moustache} attach="geometry" />
          <meshStandardMaterial color={BEARD_COLOR} roughness={0.6} metalness={0.02} attach="material" />
        </mesh>
        <mesh position={[-0.38, -0.02, 0.0]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.sideburn} attach="geometry" />
          <meshStandardMaterial color={BEARD_COLOR} roughness={0.6} metalness={0.02} attach="material" />
        </mesh>
        <mesh position={[0.38, -0.02, 0.0]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.sideburn} attach="geometry" />
          <meshStandardMaterial color={BEARD_COLOR} roughness={0.6} metalness={0.02} attach="material" />
        </mesh>
      </group>

      {/* Eyes */}
      <group position={[-0.18, 0.08, 0.38]}>
        <mesh>
          <sphereGeometry args={[0.055, 0.05, 0.035, 24, 16]} />
          <meshStandardMaterial color={EYE_WHITE_COLOR} roughness={0.1} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0.022]}>
          <circleGeometry args={[0.012, 16]} />
          <meshStandardMaterial color={PUPIL_COLOR} attach="material" />
        </mesh>
      </group>
      <group position={[0.18, 0.08, 0.38]}>
        <mesh>
          <sphereGeometry args={[0.055, 0.05, 0.035, 24, 16]} />
          <meshStandardMaterial color={EYE_WHITE_COLOR} roughness={0.1} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0.022]}>
          <circleGeometry args={[0.012, 16]} />
          <meshStandardMaterial color={PUPIL_COLOR} attach="material" />
        </mesh>
      </group>

      {/* Sunglasses - static */}
      <group position={[0, 0.08, 0.42]}>
        <mesh castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.sunglassFrame} attach="geometry" />
          <meshStandardMaterial color={SUNGLASS_FRAME_COLOR} roughness={0.1} metalness={0.4} attach="material" />
        </mesh>
        <mesh position={[0.3, 0, 0]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.sunglassFrame} attach="geometry" />
          <meshStandardMaterial color={SUNGLASS_FRAME_COLOR} roughness={0.1} metalness={0.4} attach="material" />
        </mesh>
        <mesh position={[0.15, 0, 0.002]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.sunglassBridge} attach="geometry" />
          <meshStandardMaterial color={SUNGLASS_FRAME_COLOR} roughness={0.1} metalness={0.4} attach="material" />
        </mesh>
        <mesh position={[0.15, 0.045, 0]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.sunglassTopBar} attach="geometry" />
          <meshStandardMaterial color={SUNGLASS_FRAME_COLOR} roughness={0.1} metalness={0.4} attach="material" />
        </mesh>
        <mesh position={[-0.195, 0, -0.01]} rotation={[0, 0, -0.1]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.sunglassTemple} attach="geometry" />
          <meshStandardMaterial color={SUNGLASS_FRAME_COLOR} roughness={0.1} metalness={0.4} attach="material" />
        </mesh>
        <mesh position={[0.495, 0, -0.01]} rotation={[0, 0, 0.1]} castShadow receiveShadow>
          <primitive object={roundedBoxGeometries.sunglassTemple} attach="geometry" />
          <meshStandardMaterial color={SUNGLASS_FRAME_COLOR} roughness={0.1} metalness={0.4} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <primitive object={roundedBoxGeometries.sunglassLens} attach="geometry" />
          <meshStandardMaterial color={SUNGLASS_LENS_COLOR} roughness={0.0} metalness={0.95} transparent={true} opacity={SUNGLASS_LENS_OPACITY} attach="material" />
        </mesh>
        <mesh position={[0.3, 0, 0.012]}>
          <primitive object={roundedBoxGeometries.sunglassLens} attach="geometry" />
          <meshStandardMaterial color={SUNGLASS_LENS_COLOR} roughness={0.0} metalness={0.95} transparent={true} opacity={SUNGLASS_LENS_OPACITY} attach="material" />
        </mesh>
      </group>
    </group>
  );
}