'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/helpers';
import { ENGINEERING, PHOTOGRAPHY } from '@/lib/constants';

type SidePanelProps = {
  side: 'left' | 'right';
  isActive: boolean;
  title: string;
  subtitle: string;
  projects: Array<{ id: string; title: string; category: string }>;
  className?: string;
};

export function SidePanel({ side, isActive, title, subtitle, projects, className }: SidePanelProps) {
  const isEngineering = side === 'left';
  const colors = isEngineering ? ENGINEERING : PHOTOGRAPHY;

  const borderColor = isActive ? colors.primary : 'rgba(255, 255, 255, 0.1)';
  const bgColor = isActive ? colors.primary : 'transparent';

  return (
    <motion.div
      className={cn(
        'flex flex-col items-start gap-4 p-6',
        'bg-black/30 backdrop-blur-xl',
        'rounded-2xl',
        'max-w-xs',
        className
      )}
      style={{
        borderColor,
        borderWidth: '1px',
        borderStyle: 'solid',
        backgroundColor: isActive ? `${bgColor}20` : 'transparent',
      }}
      initial={{ opacity: 0, x: side === 'left' ? -40 : 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Header */}
      <motion.h2
        className="text-sm font-medium tracking-wider"
        style={{ color: colors.primary }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {title}
      </motion.h2>

      <motion.h3
        className="text-xl font-bold"
        style={{ color: colors.text }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        {subtitle}
      </motion.h3>

      {/* Projects List */}
      <motion.ul
        className="flex flex-col gap-2 mt-2 w-full"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {projects.map((project) => (
          <li
            key={project.id}
            className={cn(
              'group cursor-pointer',
              'rounded-lg px-3 py-2',
              'transition-all duration-300',
              isActive ? `bg-[${colors.primary}]/20` : 'hover:bg-white/5'
            )}
          >
            <div className="flex flex-col">
              <span className="font-medium text-sm">
                {project.title}
              </span>
              <span className="text-xs text-gray-400">
                {project.category}
              </span>
            </div>
          </li>
        ))}
      </motion.ul>
    </motion.div>
  );
}