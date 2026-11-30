'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/helpers';
import { ENGINEERING, PHOTOGRAPHY, SPACING, ANIMATIONS } from '@/lib/constants';
import { ENGINEERING_PROJECTS, PHOTOGRAPHY_PROJECTS } from '@/lib/constants';
import { useCursor } from '@/app/tracking/cursor-context';
import { SidePanel } from './side-panel';
import { PortraitScene } from '@/components/three/portrait-scene';

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

export function SplitScreen() {
  const { hoveredSide, isReducedMotion, setHoveredSide } = useCursor();

  const isLeftActive = hoveredSide === 'left';
  const isRightActive = hoveredSide === 'right';

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Three-column grid layout */}
      <div className="grid h-full grid-cols-[1fr_auto_1fr] gap-0">
        {/* LEFT COLUMN - Mechanical Engineering */}
        <motion.div
          className="relative flex flex-col h-full overflow-hidden"
          style={{ minWidth: 0 }}
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: easeOut }}
          onMouseEnter={() => setHoveredSide('left')}
          onMouseLeave={() => setHoveredSide(null)}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--eng-bg)] to-transparent opacity-30" />

          {/* Side Panel */}
          <SidePanel
            side="left"
            isActive={isLeftActive}
            title="MECHANICAL ENGINEERING"
            subtitle="Robotics & Automation"
            projects={ENGINEERING_PROJECTS as unknown as Array<{ id: string; title: string; category: string }>}
          />
        </motion.div>

        {/* CENTER COLUMN - 3D Portrait + Name */}
        <motion.div
          className="relative flex flex-col items-center justify-center px-4"
          style={{
            minWidth: 0,
            maxWidth: '380px',
            flexShrink: 0,
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1, ease: easeOut }}
        >
          {/* Vertical seam lines connecting to top/bottom */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 pointer-events-none">
            <div className="absolute top-0 bottom-0 w-full">
              <motion.div
                className="absolute top-0 bottom-0 w-full"
                style={{
                  background:
                    'linear-gradient(180deg, ' +
                    ENGINEERING.primary + '00 0%, ' +
                    ENGINEERING.primary + '40 20%, ' +
                    ENGINEERING.primary + '80 50%, ' +
                    PHOTOGRAPHY.primary + '80 50%, ' +
                    PHOTOGRAPHY.primary + '40 80%, ' +
                    PHOTOGRAPHY.primary + '00 100%)',
                }}
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </div>

          <div className="relative right-1/2 top-0 bottom-0 w-px translate-x-1/2 pointer-events-none">
            <motion.div
              className="absolute top-0 bottom-0 w-full"
              style={{
                background:
                  'linear-gradient(180deg, ' +
                  ENGINEERING.primary + '00 0%, ' +
                  ENGINEERING.primary + '40 20%, ' +
                  ENGINEERING.primary + '80 50%, ' +
                  PHOTOGRAPHY.primary + '80 50%, ' +
                  PHOTOGRAPHY.primary + '40 80%, ' +
                  PHOTOGRAPHY.primary + '00 100%)',
              }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
            />
          </div>

          {/* Portrait Scene */}
          <div className="relative w-full aspect-square max-w-xs">
            <PortraitScene />
          </div>

          {/* Name and title overlay - BELOW avatar */}
          <motion.div
            className="text-center pointer-events-none w-full mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
              ANISH SADVILKAR
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 font-medium max-w-xs mx-auto">
              Mechanical Engineer • Photographer
            </p>
          </motion.div>

          {/* Switch Universe Button - Bottom of center column */}
          <motion.div
            className="w-full mt-auto mb-8 pointer-events-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
          >
            <SwitchUniverseButton />
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN - Photography */}
        <motion.div
          className="relative flex flex-col h-full overflow-hidden"
          style={{ minWidth: 0 }}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: easeOut }}
          onMouseEnter={() => setHoveredSide('right')}
          onMouseLeave={() => setHoveredSide(null)}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-l from-[var(--photo-bg)] to-transparent opacity-30" />

          {/* Side Panel */}
          <SidePanel
            side="right"
            isActive={isRightActive}
            title="PHOTOGRAPHY"
            subtitle="Visual Storytelling"
            projects={PHOTOGRAPHY_PROJECTS as unknown as Array<{ id: string; title: string; category: string }>}
          />
        </motion.div>
      </div>
    </div>
  );
}

function SwitchUniverseButton() {
  const { hoveredSide } = useCursor();
  const isLeft = hoveredSide === 'left';
  const isRight = hoveredSide === 'right';

  const borderColor = isLeft
    ? ENGINEERING.primary
    : isRight
    ? PHOTOGRAPHY.primary
    : 'rgba(255, 255, 255, 0.2)';
  const textColor = isLeft
    ? ENGINEERING.primary
    : isRight
    ? PHOTOGRAPHY.primary
    : '#ffffff';

  return (
    <button
      className={cn(
        'relative group w-full max-w-xs mx-auto px-8 py-4 rounded-full',
        'backdrop-blur-xl bg-black/50',
        'border border-solid',
        'font-mono text-sm tracking-widest uppercase',
        'transition-all duration-500',
        'hover:scale-105',
        'focus:outline-none focus:ring-2 focus:ring-white/50'
      )}
      style={{
        borderColor: borderColor + '40',
        color: textColor,
      }}
    >
      <span className="relative z-10 flex items-center justify-center gap-3">
        <span>SWITCH UNIVERSE</span>
        <motion.div
          className="w-6 h-6 rounded-full flex items-center justify-center"
          style={{
            background: isLeft
              ? ENGINEERING.primary
              : isRight
              ? PHOTOGRAPHY.primary
              : 'transparent',
          }}
          animate={{
            rotate: isLeft || isRight ? 180 : 0,
            scale: isLeft || isRight ? 1.2 : 1,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <svg
            className="w-4 h-4 text-black"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </motion.div>
      </span>
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full blur-xl opacity-0 group-hover:opacity-100"
        style={{
          background: isLeft
            ? ENGINEERING.primary
            : isRight
            ? PHOTOGRAPHY.primary
            : 'transparent',
        }}
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </button>
  );
}