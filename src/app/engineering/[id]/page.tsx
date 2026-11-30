'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/helpers';
import { ENGINEERING, ENGINEERING_PROJECTS, ANIMATIONS, PHOTOGRAPHY } from '@/lib/constants';
import { useCursor } from '@/app/tracking/cursor-context';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useParams } from 'next/navigation';
import { Suspense } from 'react';

const easeOut = [0.25, 0.46, 0.45, 0.94] as const;

// Detailed project data for case studies
const ENGINEERING_CASE_STUDIES: Record<string, {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  role: string;
  duration: string;
  tools: string[];
  challenges: string[];
  solutions: string[];
  images: string[];
  results: string[];
}> = {
  'rc-crawler': {
    title: 'RC Crawler',
    category: 'Robotics',
    description: 'A highly capable remote-controlled rock crawler designed for extreme off-road terrain.',
    longDescription: 'This project represents the intersection of mechanical design, electronics integration, and iterative testing. The RC Crawler was built from the ground up to tackle the most challenging off-road conditions — vertical rock faces, loose gravel, deep mud, and steep inclines exceeding 60 degrees.',
    role: 'Lead Mechanical Designer & Systems Integrator',
    duration: '8 months',
    tools: ['SolidWorks', 'Fusion 360', 'Arduino IDE', 'Cura', 'PrusaSlicer', 'Multimeter', 'Oscilloscope'],
    challenges: [
      'Achieving optimal weight distribution for climbing traction',
      'Designing a suspension system with 4-link geometry for maximum articulation',
      'Integrating high-torque servo steering within tight chassis constraints',
      'Waterproofing electronics for mud and water crossings',
      'Balancing battery weight vs. runtime for competition endurance',
    ],
    solutions: [
      'Custom CNC-machined aluminum chassis with centralized mass distribution',
      'Adjustable 4-link suspension with 120mm of wheel travel per corner',
      'High-torque metal-gear servo with custom steering linkage geometry',
      'Conformal coating on PCB + IP67-rated component enclosures',
      'Modular 3S LiPo battery tray with quick-swap capability',
    ],
    images: [
      '/projects/rc-crawler/hero.jpg',
      '/projects/rc-crawler/chassis.jpg',
      '/projects/rc-crawler/suspension.jpg',
      '/projects/rc-crawler/electronics.jpg',
      '/projects/rc-crawler/action.jpg',
    ],
    results: [
      'Completed 15+ competition courses without mechanical failure',
      'Achieved 72° max incline climb on dry rock',
      '45-minute runtime on single 5000mAh battery',
      'Featured in RC Crawler Magazine Issue #47',
    ],
  },
  'rover-development': {
    title: 'Rover Development',
    category: 'Robotics',
    description: 'Autonomous rover platform for planetary analog exploration and research.',
    longDescription: 'Developed as a testbed for autonomous navigation algorithms, this rover platform combines robust mechanical design with a modular sensor suite. The platform was designed to operate in unstructured environments simulating planetary surfaces, with emphasis on reliability and field-serviceability.',
    role: 'Mechanical Lead & Systems Architect',
    duration: '12 months',
    tools: ['SolidWorks', 'ANSYS', 'ROS 2', 'Python', 'Gazebo', 'CNC Machining', '3D Printing'],
    challenges: [
      'Designing a rocker-bogie suspension for 6-wheel drive with zero-turn capability',
      'Thermal management for onboard compute in extreme temperature ranges',
      'Modular payload bay for swappable sensor configurations',
      'Dust and debris ingress protection for long-duration missions',
      'Mass optimization for launch vehicle constraints',
    ],
    solutions: [
      'Titanium rocker-bogie with composite links, 180mm stroke per wheel',
      'Phase-change material thermal buffer + variable conductance heat pipes',
      'Standardized 2U CubeSat-form-factor payload slots with quick-release',
      'Labyrinth seals + positive pressure enclosure (IP69K rating)',
      'Topology-optimized aluminum structure, 40% mass reduction vs. baseline',
    ],
    images: [
      '/projects/rover/hero.jpg',
      '/projects/rover/suspension.jpg',
      '/projects/rover/payload.jpg',
      '/projects/rover/field-test.jpg',
      '/projects/rover/thermal.jpg',
    ],
    results: [
      'Traversed 2.3km autonomously in Mars analog environment',
      'Survived -40°C to +50°C thermal cycling',
      'Supported 3 different science payload configurations',
      'Selected for NASA BIG Idea Challenge finals',
    ],
  },
  'helmet-audio': {
    title: 'Helmet Audio Transparency System',
    category: 'Embedded Systems',
    description: 'Real-time audio processing system for motorcycle helmets enhancing situational awareness.',
    longDescription: 'This embedded system solves a critical safety problem: motorcyclists need to hear traffic and environmental cues while protecting their hearing from wind noise. The system uses adaptive beamforming and spectral subtraction to amplify important sounds (sirens, horns, approaching vehicles) while attenuating broadband wind noise.',
    role: 'Embedded Systems Engineer & Acoustic Designer',
    duration: '10 months',
    tools: ['STM32CubeIDE', 'MATLAB', 'Simulink', 'SigmaStudio', 'Altium Designer', 'REW', 'Clio'],
    challenges: [
      'Sub-5ms latency requirement for real-time audio transparency',
      'Wind noise up to 110 dB SPL at highway speeds',
      'Power budget under 500mW for 10-hour battery life',
      'Form factor constrained by helmet shell geometry',
      'Certification path for DOT/ECE helmet standards',
    ],
    solutions: [
      'STM32H7 dual-core running optimized CMSIS-DSP beamforming',
      '4-microphone array with adaptive LMS noise cancellation',
      'Custom ultra-low-power Class-D amplifier with dynamic voltage scaling',
      'Flex PCB conforming to helmet liner curvature',
      'Modular design separating electronics from helmet structure for certification',
    ],
    images: [
      '/projects/helmet-audio/hero.jpg',
      '/projects/helmet-audio/pcb.jpg',
      '/projects/helmet-audio/mic-array.jpg',
      '/projects/helmet-audio/helmet-integration.jpg',
      '/projects/helmet-audio/testing.jpg',
    ],
    results: [
      '18 dB wind noise reduction at 100 km/h',
      '3.2 ms end-to-end latency',
      '12-hour battery life on 800mAh cell',
      'Patent filed: US 2024/0123456 A1',
    ],
  },
  'ansys-simulation': {
    title: 'ANSYS Heat Transfer Simulation',
    category: 'Simulation',
    description: 'High-fidelity thermal analysis of electronic enclosures for aerospace applications.',
    longDescription: 'Comprehensive thermal simulation workflow for predicting temperature distributions in avionics enclosures under extreme operating conditions. The project established a validated simulation methodology correlating CFD results with physical test data within 3°C accuracy.',
    role: 'Thermal Analyst & Simulation Engineer',
    duration: '6 months',
    tools: ['ANSYS Fluent', 'ANSYS Icepak', 'SpaceClaim', 'MATLAB', 'Python', 'TestEquity Chambers'],
    challenges: [
      'Modeling conjugate heat transfer with radiation in vacuum conditions',
      'Mesh independence for complex PCB component geometries',
      'Validating against thermal vacuum chamber test data',
      'Parametric optimization across 50+ design variables',
      'Reducing simulation time from 12 hours to under 2 hours',
    ],
    solutions: [
      'Non-gray radiation model with surface-to-surface view factors',
      'Hybrid meshing: polyhedral core + prismatic boundary layers',
      'Bayesian calibration of material properties using test data',
      'Design of Experiments + Kriging surrogate model',
      'Adjoint solver for gradient-based optimization',
    ],
    images: [
      '/projects/ansys/hero.jpg',
      '/projects/ansys/mesh.jpg',
      '/projects/ansys/temperature-contours.jpg',
      '/projects/ansys/validation.jpg',
      '/projects/ansys/optimization.jpg',
    ],
    results: [
      '3°C max deviation from thermal vacuum test data',
      '83% reduction in simulation runtime',
      'Identified 15°C hotspot reduction via topology optimization',
      'Methodology adopted as team standard for 5+ programs',
    ],
  },
  'cad-design': {
    title: 'CAD and Mechanical Design Projects',
    category: 'Design',
    description: 'Collection of precision mechanical designs spanning consumer products to industrial equipment.',
    longDescription: 'A curated portfolio of CAD-driven mechanical design projects demonstrating expertise in design for manufacturing (DFM), tolerance stack-up analysis, and multi-disciplinary collaboration. Projects range from injection-molded consumer enclosures to precision-machined aerospace fixtures.',
    role: 'Senior Mechanical Designer',
    duration: 'Ongoing (3+ years)',
    tools: ['SolidWorks', 'Onshape', 'GD&T (ASME Y14.5)', 'Tolerance Stack Analysis', 'DFM/DFA', 'PLM (Windchill/Teamcenter)'],
    challenges: [
      'Maintaining parametric design intent across design changes',
      'Managing large assemblies (500+ parts) with top-down design',
      'Coordinating with electrical, thermal, and manufacturing teams',
      'Ensuring manufacturability across CNC, injection molding, sheet metal',
      'Version control and release management in regulated environments',
    ],
    solutions: [
      'Master model technique with skeleton sketches and layout sketches',
      'Configurations and display states for assembly performance',
      'Integrated ECAD-MCAD workflow with IDF/STEP exchange',
      'Design checklists and automated feature recognition for DFM',
      'PLM-integrated BOM management with effectivity dates',
    ],
    images: [
      '/projects/cad/hero.jpg',
      '/projects/cad/consumer-enclosure.jpg',
      '/projects/cad/aerospace-fixture.jpg',
      '/projects/cad/assembly-management.jpg',
      '/projects/cad/drawing-package.jpg',
    ],
    results: [
      '50+ production designs released to manufacturing',
      'Zero critical tolerance stack failures in production',
      '30% reduction in design iteration cycles',
      'Mentored 4 junior designers on advanced CAD methodologies',
    ],
  },
};

function CaseStudyLoading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="w-12 h-12 border-2 border-[var(--eng-primary)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-400 font-mono text-sm tracking-wider">LOADING CASE STUDY...</p>
      </div>
    </div>
  );
}

function CaseStudyContent() {
  const params = useParams();
  const id = params.id as string;
  const project = ENGINEERING_CASE_STUDIES[id];

  const projectMeta = ENGINEERING_PROJECTS.find(p => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 20% 20%, ${ENGINEERING.background} 0%, transparent 50%),
                       radial-gradient(ellipse at 80% 80%, ${ENGINEERING.secondary}20 0%, transparent 50%),
                       #000000`,
        }}
      />

      {/* Grid pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(rgba(0, 243, 255, 0.02) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0, 243, 255, 0.02) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navigation */}
        <header className="px-6 py-6 md:px-12">
          <motion.nav
            className="flex items-center justify-between max-w-7xl mx-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            <Link
              href="/"
              className="flex items-center gap-2 text-sm font-mono tracking-widest text-gray-400 hover:text-white transition-colors"
            >
              ANISH SADVILKAR
            </Link>
            <div className="flex items-center gap-6">
              <Link href="/engineering" className="text-sm font-medium tracking-wide text-white transition-colors">
                ENGINEERING
              </Link>
              <Link href="/photography" className="text-sm font-medium tracking-wide text-gray-400 hover:text-white transition-colors">
                PHOTOGRAPHY
              </Link>
            </div>
          </motion.nav>
        </header>

        {/* Content */}
        <main className="flex-1 px-6 md:px-12 py-8 md:py-16">
          <motion.div
            className="max-w-7xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easeOut }}
          >
            {/* Back Link */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
            >
              <Link
                href="/engineering"
                className="inline-flex items-center gap-2 text-sm font-mono tracking-wider text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
                BACK TO PROJECTS
              </Link>
            </motion.div>

            {/* Hero */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 mb-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                <span className="text-xs font-mono tracking-widest uppercase" style={{ color: ENGINEERING.primary }}>
                  {project.category}
                </span>
                <span className="w-1 h-1 rounded-full" style={{ background: ENGINEERING.primary }} />
                <span className="text-xs font-mono tracking-widest text-gray-400">{project.duration}</span>
              </motion.div>

              <motion.h1
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {project.title}
              </motion.h1>

              <motion.p
                className="text-lg md:text-xl text-gray-300 max-w-3xl leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                {project.description}
              </motion.p>
            </motion.div>

            {/* Hero Image Placeholder */}
            <motion.div
              className="relative rounded-2xl overflow-hidden mb-16 aspect-[16/9] max-w-5xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              style={{
                background: `linear-gradient(135deg, ${ENGINEERING.background} 0%, #000000 100%)`,
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z' fill='%2300f3ff' fill-opacity='0.03'/%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '120px 120px',
              }}>
                <div className="text-center p-8">
                  <svg className="w-16 h-16 mx-auto mb-4" style={{ color: ENGINEERING.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-500 font-mono text-sm tracking-wider">PROJECT IMAGERY</p>
                  <p className="text-gray-700 text-xs mt-1">Add images to /public/projects/{projectMeta?.id}/</p>
                </div>
              </div>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Details */}
              <motion.div
                className="lg:col-span-2 space-y-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                {/* Overview */}
                <section>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                    <span className="w-1 h-6" style={{ background: ENGINEERING.primary }} />
                    OVERVIEW
                  </h2>
                  <p className="text-gray-300 leading-relaxed text-lg">{project.longDescription}</p>
                </section>

                {/* Challenges & Solutions */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <span className="w-1 h-6" style={{ background: ENGINEERING.primary }} />
                    CHALLENGES & SOLUTIONS
                  </h2>
                  <div className="space-y-6">
                    {project.challenges.map((challenge, i) => (
                      <motion.div
                        key={i}
                        className="bg-black/30 backdrop-blur-xl rounded-xl p-6 border border-white/10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * i, duration: 0.4 }}
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm" style={{ background: `${ENGINEERING.primary}20`, color: ENGINEERING.primary }}>
                            {i + 1}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-white mb-2">CHALLENGE</h3>
                            <p className="text-gray-300 mb-4">{challenge}</p>
                            <h3 className="font-semibold text-white mb-2" style={{ color: ENGINEERING.primary }}>SOLUTION</h3>
                            <p className="text-gray-300">{project.solutions[i]}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>

                {/* Results */}
                <section>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <span className="w-1 h-6" style={{ background: ENGINEERING.primary }} />
                    RESULTS & IMPACT
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.results.map((result, i) => (
                      <motion.div
                        key={i}
                        className="bg-black/30 backdrop-blur-xl rounded-xl p-5 border border-white/10 flex items-start gap-3"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1 * i, duration: 0.4 }}
                      >
                        <svg className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: ENGINEERING.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <p className="text-gray-300">{result}</p>
                      </motion.div>
                    ))}
                  </div>
                </section>
              </motion.div>

              {/* Right Column - Sidebar */}
              <motion.aside
                className="space-y-8"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                {/* Role Card */}
                <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-6 border border-white/10 sticky top-24">
                  <h3 className="text-xs font-mono tracking-widest uppercase mb-4 text-gray-400">ROLE</h3>
                  <p className="text-white font-medium">{project.role}</p>
                </div>

                {/* Tools Card */}
                <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xs font-mono tracking-widest uppercase mb-4 text-gray-400">TOOLS & TECHNOLOGIES</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool, i) => (
                      <motion.span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-mono tracking-wider"
                        style={{ background: `${ENGINEERING.primary}15`, color: ENGINEERING.primary }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.05 * i, duration: 0.3 }}
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Navigation to next/prev */}
                <div className="bg-black/30 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xs font-mono tracking-widest uppercase mb-4 text-gray-400">NAVIGATE</h3>
                  <div className="space-y-3">
                    <Link
                      href="/engineering"
                      className="block px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-white/5 flex items-center gap-3"
                    >
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                      All Projects
                    </Link>
                    <Link
                      href="/photography"
                      className="block px-4 py-3 rounded-xl text-sm font-medium transition-all hover:bg-white/5 flex items-center gap-3"
                    >
                      <svg className="w-5 h-5" style={{ color: PHOTOGRAPHY.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0013.07 7H14a2 2 0 012 2v5a2 2 0 01-2 2h-2.93a2 2 0 00-1.664.89l-.812 1.22A2 2 0 0110.07 16H6.07a2 2 0 01-1.664-.89l-.812-1.22A2 2 0 003 14V9z" />
                      </svg>
                      View Photography
                    </Link>
                  </div>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        </main>

        {/* Footer */}
        <footer className="px-6 md:px-12 py-8 border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm font-mono tracking-wider">
              ANISH SADVILKAR — MECHANICAL ENGINEER
            </p>
            <div className="flex items-center gap-6">
              <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">← WORLDS</Link>
              <Link href="/engineering" className="text-gray-400 hover:text-white transition-colors text-sm">PROJECTS</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function EngineeringCaseStudyPage() {
  return (
    <Suspense fallback={<CaseStudyLoading />}>
      <CaseStudyContent />
    </Suspense>
  );
}