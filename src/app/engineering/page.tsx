'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/helpers';
import { ENGINEERING, ENGINEERING_PROJECTS, ENGINEERING_SKILLS, ENGINEERING_CASE_STUDIES, ANIMATIONS, SPACING, EDUCATION } from '@/lib/constants';
import { useCursor } from '@/app/tracking/cursor-context';
import Link from 'next/link';
import { CursorProvider } from '@/app/tracking/cursor-context';
import { useState, useEffect } from 'react';

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

function EngineeringPageContent() {
  const { hoveredSide } = useCursor();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background gradient */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        style={{
          background: `radial-gradient(ellipse at center, ${ENGINEERING.background} 0%, #000000 70%)`,
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 243, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 243, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Floating geometric shapes */}
      <FloatingShapes color={ENGINEERING.primary} count={5} />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation Header */}
        <header className="px-6 py-6 md:px-12">
          <motion.nav
            className="flex items-center justify-between max-w-7xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut }}
          >
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="flex items-center gap-2 text-sm font-mono tracking-widest text-gray-400 hover:text-white transition-colors"
              >
                <span>ANISH SADVILKAR</span>
              </Link>
            </div>
            <div className="flex items-center gap-6">
              <Link
                href="/engineering"
                className={cn(
                  'text-sm font-medium tracking-wide transition-colors',
                  'text-white'
                )}
              >
                ENGINEERING
              </Link>
              <Link
                href="/photography"
                className={cn(
                  'text-sm font-medium tracking-wide transition-colors',
                  'text-gray-400 hover:text-white'
                )}
              >
                PHOTOGRAPHY
              </Link>
            </div>
          </motion.nav>
        </header>

        {/* Hero Section */}
        <section className="relative flex-1 flex items-center justify-center px-6 md:px-12 pt-12 pb-20">
          <motion.div
            className="max-w-7xl w-full"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1, ease: easeOut }}
          >
            {/* Category Badge */}
            <motion.div
              className="inline-flex items-center gap-2 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6, ease: easeOut }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ background: ENGINEERING.primary }}
              />
              <span className="text-sm font-mono tracking-widest uppercase" style={{ color: ENGINEERING.primary }}>
                MECHANICAL ENGINEERING
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.05] mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: easeOut }}
            >
              <span className="block text-white">Engineer by</span>
              <span className="block" style={{ color: ENGINEERING.primary }}>curiosity</span>
              <span className="block text-gray-400 text-2xl md:text-3xl lg:text-4xl font-normal mt-4">
                Building intelligent systems that move
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8, ease: easeOut }}
            >
              From autonomous rovers navigating unknown terrain to precision CNC machines milling circuit boards,
              I design mechanical systems that bridge the gap between digital intelligence and physical reality.
              Every project is a study in constraints — weight, power, materials, and the unforgiving laws of physics.
            </motion.p>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8, ease: easeOut }}
            >
              <StatCard value={ENGINEERING_PROJECTS.length} label="Projects" color={ENGINEERING.primary} suffix="+" />
              <StatCard value={ENGINEERING_SKILLS.length} label="Core Skills" color={ENGINEERING.secondary} />
              <StatCard value="3" label="Domains" color={ENGINEERING.accent} />
              <StatCard value="∞" label="Iterations" color="#7b2ff7" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8, ease: easeOut }}
            >
              <Link
                href="#projects"
                className={cn(
                  'px-8 py-4 rounded-full font-mono text-sm tracking-widest uppercase',
                  'transition-all duration-300 hover:scale-105',
                  'focus:outline-none focus:ring-2 focus:ring-white/50'
                )}
                style={{
                  background: ENGINEERING.primary,
                  color: '#000',
                }}
              >
                VIEW PROJECTS
              </Link>
              <Link
                href="/photography"
                className={cn(
                  'px-8 py-4 rounded-full font-mono text-sm tracking-widest uppercase',
                  'border border-solid transition-all duration-300 hover:scale-105',
                  'focus:outline-none focus:ring-2 focus:ring-white/50'
                )}
                style={{
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                  color: '#fff',
                }}
              >
                VIEW PHOTOGRAPHY
              </Link>
            </motion.div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="px-6 md:px-12 pb-20">
          <motion.div
            className="max-w-7xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeOut }}
          >
            {/* Section Header */}
            <motion.div
              className="flex items-end justify-between mb-16"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: easeOut }}
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                  Selected Work
                </h2>
                <p className="text-gray-400 font-mono text-sm tracking-wider">
                  {ENGINEERING_PROJECTS.length} PROJECTS
                </p>
              </div>
            </motion.div>

            {/* Projects Grid */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: easeOut }}
            >
              {ENGINEERING_PROJECTS.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  colors={ENGINEERING}
                  caseStudy={ENGINEERING_CASE_STUDIES[project.id]}
                />
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Skills Section */}
        <section className="px-6 md:px-12 pb-20">
          <motion.div
            className="max-w-7xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeOut }}
          >
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: easeOut }}
            >
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                Technical Skills
              </h2>
              <p className="text-gray-400 font-mono text-sm tracking-wider">
                {ENGINEERING_SKILLS.length} CORE COMPETENCIES
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8, ease: easeOut }}
            >
              {ENGINEERING_SKILLS.map((skill, index) => (
                <motion.div
                  key={skill}
                  className="group relative p-5 bg-black/30 backdrop-blur-xl rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index, duration: 0.4 }}
                  whileHover={{ x: 4 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ background: ENGINEERING.primary }} />
                    <span className="text-sm font-medium text-white">{skill}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Education */}
        <section className="px-6 md:px-12 pb-20">
          <motion.div
            className="max-w-7xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeOut }}
          >
            <motion.div
              className="bg-black/30 backdrop-blur-xl rounded-2xl p-8 md:p-12 border border-white/10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: easeOut }}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-mono tracking-widest uppercase mb-2 block" style={{ color: ENGINEERING.primary }}>
                    Education
                  </span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                    {EDUCATION.degree}
                  </h3>
                  <p className="text-gray-300 text-lg">{EDUCATION.institution}</p>
                </div>
                <div className="flex items-center gap-4 text-right md:text-left">
                  <div className="p-4 rounded-xl" style={{ background: `${ENGINEERING.primary}15`, border: `1px solid ${ENGINEERING.primary}30` }}>
                    <div className="text-3xl font-bold font-mono" style={{ color: ENGINEERING.primary }}>
                      {EDUCATION.period}
                    </div>
                    <div className="text-xs text-gray-400 tracking-wide uppercase mt-1">
                      {EDUCATION.status}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="px-6 md:px-12 py-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm font-mono tracking-wider">
              ANISH SADVILKAR — MECHANICAL ENGINEER
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                ← BACK TO WORLDS
              </Link>
              <Link
                href="/photography"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                PHOTOGRAPHY →
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function StatCard({ value, label, color, suffix = '' }: { value: string | number; label: string; color: string; suffix?: string }) {
  return (
    <div className="group relative p-6 bg-black/30 backdrop-blur-xl rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-500">
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(135deg, ${color}20, transparent)` }} />
      <div className="relative">
        <div className="text-4xl md:text-5xl font-bold font-mono mb-2" style={{ color }}>
          {value}{suffix}
        </div>
        <div className="text-sm text-gray-400 tracking-wide uppercase">{label}</div>
      </div>
    </div>
  );
}

interface ProjectCardProps {
  project: { id: string; title: string; category: string };
  index: number;
  colors: typeof ENGINEERING;
  caseStudy?: {
    description: string;
    longDescription: string;
  };
}

function ProjectCard({ project, index, colors, caseStudy }: ProjectCardProps) {
  return (
    <motion.article
      className="group relative overflow-hidden rounded-2xl bg-black/30 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all duration-500 cursor-pointer"
      style={{ minHeight: '320px' }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index, duration: 0.6, ease: easeOut }}
      whileHover={{ y: -8, boxShadow: `0 30px 60px -20px ${colors.primary}30` }}
    >
      {/* Project Image Placeholder */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="w-full h-full"
          style={{
            background: `linear-gradient(135deg, ${colors.background} 0%, #000000 100%)`,
          }}
        >
          {/* Geometric pattern overlay */}
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%23${colors.primary.replace('#', '')}' fill-opacity='0.03'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '120px 120px',
          }} />
        </div>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 p-6 h-full flex flex-col justify-end">
        {/* Category Tag */}
        <motion.span
          className="inline-block px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase mb-4"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * index + 0.5, duration: 0.4 }}
          style={{
            background: `${colors.primary}20`,
            color: colors.primary,
          }}
        >
          {project.category}
        </motion.span>

        {/* Title */}
        <motion.h3
          className="text-xl font-bold text-white mb-2 group-hover:text-[inherit] transition-colors duration-300"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * index + 0.6, duration: 0.4 }}
          style={{ color: 'inherit' }}
        >
          {project.title}
        </motion.h3>

        {/* Description preview */}
        {caseStudy && (
          <motion.p
            className="text-sm text-gray-400 line-clamp-2 mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index + 0.7, duration: 0.4 }}
          >
            {caseStudy.description}
          </motion.p>
        )}

        {/* Arrow Link */}
        <motion.div
          className="flex items-center gap-2 text-sm font-mono tracking-wider opacity-0 group-hover:opacity-100 transition-all duration-300"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 0, x: -10 }}
          whileHover={{ x: 8 }}
          style={{ color: colors.primary }}
        >
          <span>VIEW CASE STUDY</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.div>
      </div>

      {/* Glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at center, ${colors.primary}15, transparent 70%)`,
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.article>
  );
}

function FloatingShapes({ color, count }: { color: string; count: number }) {
  const [shapes, setShapes] = useState<Array<{
    id: number;
    size: number;
    x: number;
    y: number;
    delay: number;
    duration: number;
    rotate: number;
    type: number;
  }>>([]);

  useEffect(() => {
    const newShapes = Array.from({ length: count }, (_, i) => ({
      id: i,
      size: 60 + Math.random() * 120,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 4,
      duration: 8 + Math.random() * 12,
      rotate: Math.random() * 360,
      type: Math.floor(Math.random() * 3),
    }));
    setShapes(newShapes);
  }, [count]);

  if (shapes.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: shape.size,
            height: shape.size,
            opacity: 0.03,
          }}
          animate={{
            x: [0, (Math.random() - 0.5) * 100, 0],
            y: [0, (Math.random() - 0.5) * 100, 0],
            rotate: [shape.rotate, shape.rotate + 180, shape.rotate + 360],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {shape.type === 0 && (
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
              <polygon points="50,10 90,90 10,90" fill="none" stroke={color} strokeWidth="1" />
            </svg>
          )}
          {shape.type === 1 && (
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
              <rect x="10" y="10" width="80" height="80" fill="none" stroke={color} strokeWidth="1" rx="4" />
            </svg>
          )}
          {shape.type === 2 && (
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
              <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="1" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default function EngineeringPage() {
  return (
    <CursorProvider>
      <EngineeringPageContent />
    </CursorProvider>
  );
}